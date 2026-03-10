import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type User = {
    id: string;
    email: string;
    fullName?: string;
    isOnboardingComplete: boolean;
};

interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    login: (userData: Partial<User>) => void;
    logout: () => void;
    completeOnboarding: () => void;
    updateUser: (data: Partial<User>) => void;
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            user: null,
            isAuthenticated: false,

            login: (userData) => {
                const id = userData.id || Math.random().toString(36).substring(7);
                set({
                    user: {
                        id,
                        email: userData.email || '',
                        fullName: userData.fullName,
                        isOnboardingComplete: userData.isOnboardingComplete || false,
                    },
                    isAuthenticated: true,
                });
            },

            logout: () => {
                set({ user: null, isAuthenticated: false });
            },

            completeOnboarding: () => {
                set((state) => ({
                    user: state.user ? { ...state.user, isOnboardingComplete: true } : null,
                }));
            },

            updateUser: (data) => {
                set((state) => ({
                    user: state.user ? { ...state.user, ...data } : null,
                }));
            },
        }),
        {
            name: 'fitverse-auth-storage',
            storage: createJSONStorage(() => AsyncStorage),
        }
    )
);
