// store/useAuthStore.ts
import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";

export interface UserProfile {
    id: string;
    username: string;
    email?: string;
    company_id?: string;
    role?: string;
    chess_elo: number;
    chess_tactical_elo?: number;
    avatar_url?: string;
    tier?: string;
    is_pro?: boolean;
}

interface AuthState {
    user: UserProfile | null;
    isAuthenticated: boolean;
    token: string | null;

    // Actions
    login: (user: UserProfile, token: string) => void;
    logout: () => void;
    updateUser: (data: Partial<UserProfile>) => void;
}

export const useAuthStore = create<AuthState>()(
    devtools(
        persist(
            (set) => ({
                user: null,
                isAuthenticated: false,
                token: null,

                login: (user, token) => set({ user, token, isAuthenticated: true }),

                logout: () => set({ user: null, token: null, isAuthenticated: false }),

                updateUser: (data) =>
                    set((state) => {
                        const baseUser: UserProfile = state.user || {
                            id: "",
                            username: "Usuario",
                            email: "",
                            chess_elo: 1200,
                            chess_tactical_elo: 800,
                        };
                        return { user: { ...baseUser, ...data } };
                    }),
            }),
            {
                name: "titanium-auth",
            }
        )
    )
);

export const selectUser = (state: AuthState) => state.user;
export const selectIsAuthenticated = (state: AuthState) => state.isAuthenticated;
