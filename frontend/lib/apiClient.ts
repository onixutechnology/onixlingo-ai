// frontend/lib/apiClient.ts
import axios from 'axios';
import Cookies from 'js-cookie';

const DEFAULT_DEV_API = 'http://127.0.0.1:8022';
const DEFAULT_PROD_API = 'https://api.onixlingo.onixu.company';

const configuredApi =
    process.env.NEXT_PUBLIC_API_URL ||
    (process.env.NODE_ENV === 'production' ? DEFAULT_PROD_API : DEFAULT_DEV_API);

export const API_ORIGIN = configuredApi.replace(/\/api\/v1\/?$/, '').replace(/\/$/, '');
export const API_V1_URL = `${API_ORIGIN}/api/v1`;
export const WS_ORIGIN = (
    process.env.NEXT_PUBLIC_WS_URL ||
    API_ORIGIN.replace(/^https:/, 'wss:').replace(/^http:/, 'ws:')
).replace(/\/$/, '');

export function getAuthToken(): string | undefined {
    if (typeof window === 'undefined') {
        return Cookies.get('access_token');
    }
    let token =
        Cookies.get('access_token') ||
        localStorage.getItem('token') ||
        localStorage.getItem('admin_token') ||
        undefined;

    if (!token) {
        try {
            const rawAuth = localStorage.getItem('titanium-auth');
            if (rawAuth) {
                const parsed = JSON.parse(rawAuth);
                token = parsed?.state?.token || undefined;
            }
        } catch {}
    }

    if (token && !Cookies.get('access_token')) {
        Cookies.set('access_token', token, {
            expires: 30,
            secure: window.location.protocol === 'https:',
            sameSite: 'lax',
            path: '/',
        });
    }

    return token;
}

const apiClient = axios.create({
    baseURL: API_V1_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

apiClient.interceptors.request.use(
    (config) => {
        const token = getAuthToken();
        if (token && config.headers) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

apiClient.interceptors.response.use(
    (response) => response,
    (error) => {
        const hadAuthHeader = Boolean(error.config?.headers?.Authorization);
        if (error.response && error.response.status === 401 && hadAuthHeader) {
            Cookies.remove('access_token', { path: '/' });
            Cookies.remove('access_token');
            Cookies.remove('username', { path: '/' });
            Cookies.remove('username');
            if (typeof window !== 'undefined') {
                document.cookie = 'access_token=; Max-Age=0; path=/; SameSite=Lax';
                document.cookie = 'username=; Max-Age=0; path=/; SameSite=Lax';
                localStorage.removeItem('admin_token');
                localStorage.removeItem('token');
                localStorage.removeItem('titanium-auth');
                localStorage.removeItem('onix_pwa_last_route');
                try { sessionStorage.clear(); } catch {}
                window.dispatchEvent(new Event('onix_logout'));
                try { window.top?.dispatchEvent(new Event('onix_logout')); } catch {}
                if (!window.location.pathname.includes('/login')) {
                    window.location.href = '/login?expired=true';
                }
            }
        }
        return Promise.reject(error);
    }
);

export async function performFullLogout(redirectTo: string = '/login'): Promise<void> {
    Cookies.remove('access_token', { path: '/' });
    Cookies.remove('access_token');
    Cookies.remove('username', { path: '/' });
    Cookies.remove('username');

    if (typeof window !== 'undefined') {
        document.cookie = 'access_token=; Max-Age=0; path=/; SameSite=Lax';
        document.cookie = 'username=; Max-Age=0; path=/; SameSite=Lax';
        localStorage.removeItem('admin_token');
        localStorage.removeItem('token');
        localStorage.removeItem('titanium-auth');
        localStorage.removeItem('onix_pwa_last_route');
        localStorage.removeItem('onix-ui-storage');
        localStorage.removeItem('onixlingo-ui-prefs');
        try { sessionStorage.clear(); } catch {}
        window.dispatchEvent(new Event('onix_logout'));
        try { window.top?.dispatchEvent(new Event('onix_logout')); } catch {}
    }

    await Promise.race([
        apiClient.post('/auth/logout').catch(() => {}),
        new Promise((resolve) => setTimeout(resolve, 400)),
    ]);

    if (typeof window !== 'undefined') {
        window.location.replace(redirectTo);
    }
}

export function extractApiError(error: any, fallback: string = 'Ocurrió un error inesperado.'): string {
    const detail = error?.response?.data?.detail;
    const statusCode = error?.response?.status;
    if (typeof detail === 'string' && detail.trim()) {
        return statusCode ? `Error ${statusCode}: ${detail}` : detail;
    }
    if (Array.isArray(detail) && detail.length > 0) {
        return detail.map((d: any) => d?.msg || JSON.stringify(d)).join(' · ');
    }
    if (typeof error?.response?.data?.message === 'string' && error.response.data.message.trim()) {
        return error.response.data.message;
    }
    if (typeof error?.message === 'string' && error.message.trim()) {
        return error.message;
    }
    return fallback;
}

export default apiClient;
