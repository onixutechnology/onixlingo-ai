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
            Cookies.remove('username', { path: '/' });
            if (typeof window !== 'undefined') {
                localStorage.removeItem('admin_token');
                localStorage.removeItem('token');
                localStorage.removeItem('titanium-auth');
                if (!window.location.pathname.includes('/login')) {
                    window.location.href = '/login?expired=true';
                }
            }
        }
        return Promise.reject(error);
    }
);

export default apiClient;
