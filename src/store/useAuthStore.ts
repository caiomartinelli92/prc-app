import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AuthUser } from '@types/index';

interface AuthState {
  user: AuthUser | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  error: string | null;

  setUser: (user: AuthUser | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  login: (cpf: string, password: string) => Promise<void>;
  register: (data: RegistrationData) => Promise<void>;
  logout: () => Promise<void>;
  restoreToken: () => Promise<void>;
  clearError: () => void;
}

export interface RegistrationData {
  name: string;
  cpf: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isLoading: false,
  isAuthenticated: false,
  error: null,

  setUser: (user) => {
    set({ user, isAuthenticated: !!user });
  },

  setLoading: (isLoading) => {
    set({ isLoading });
  },

  setError: (error) => {
    set({ error });
  },

  login: async (cpf: string, password: string) => {
    set({ isLoading: true, error: null });
    try {
      // Mock API call - Replace with real API
      const mockUser: AuthUser = {
        id: '1',
        name: 'João Silva',
        cpf,
        email: 'joao@example.com',
        token: 'mock-token-' + Date.now(),
        expiresIn: 86400,
      };

      await AsyncStorage.setItem('@auth_user', JSON.stringify(mockUser));
      await AsyncStorage.setItem('@auth_token', mockUser.token);

      set({
        user: mockUser,
        isAuthenticated: true,
        isLoading: false,
      });
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Login failed',
        isLoading: false,
      });
      throw error;
    }
  },

  register: async (data: RegistrationData) => {
    set({ isLoading: true, error: null });
    try {
      if (data.password !== data.confirmPassword) {
        throw new Error('Passwords do not match');
      }

      // Mock API call - Replace with real API
      const mockUser: AuthUser = {
        id: 'new-' + Date.now(),
        name: data.name,
        cpf: data.cpf,
        email: data.email,
        token: 'mock-token-' + Date.now(),
        expiresIn: 86400,
      };

      await AsyncStorage.setItem('@auth_user', JSON.stringify(mockUser));
      await AsyncStorage.setItem('@auth_token', mockUser.token);

      set({
        user: mockUser,
        isAuthenticated: true,
        isLoading: false,
      });
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Registration failed',
        isLoading: false,
      });
      throw error;
    }
  },

  logout: async () => {
    set({ isLoading: true });
    try {
      await AsyncStorage.removeItem('@auth_user');
      await AsyncStorage.removeItem('@auth_token');
      set({
        user: null,
        isAuthenticated: false,
        isLoading: false,
        error: null,
      });
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Logout failed',
        isLoading: false,
      });
    }
  },

  restoreToken: async () => {
    set({ isLoading: true });
    try {
      const userStr = await AsyncStorage.getItem('@auth_user');
      if (userStr) {
        const user = JSON.parse(userStr) as AuthUser;
        set({ user, isAuthenticated: true });
      }
    } catch (error) {
      console.error('Token restoration failed:', error);
    } finally {
      set({ isLoading: false });
    }
  },

  clearError: () => {
    set({ error: null });
  },
}));
