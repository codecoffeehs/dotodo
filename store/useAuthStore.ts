import axios, { isAxiosError } from "axios";
import * as SecureStore from "expo-secure-store";
import { create } from "zustand";

/* =======================
   Types
======================= */

interface UserResponse {
  userId: string;
  initials: string;
}

interface AuthApiResponse {
  token: string;
  userResponse: UserResponse;
}

interface SignupPayload {
  fullName: string;
  username: string;
  password: string;
}

interface LoginPayload {
  username: string;
  password: string;
}

/* =======================
   Store
======================= */

interface AuthState {
  token: string | null;
  user: UserResponse | null;
  isLoading: boolean;
  error: string | null;
  isAuthenticated: boolean;
  checkToken: () => Promise<void>;
  signup: (data: SignupPayload) => Promise<void>;
  login: (data: LoginPayload) => Promise<void>;
  logout: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  token: null,
  isAuthenticated: false,
  user: null,
  isLoading: false,
  error: null,

  signup: async ({ fullName, username, password }) => {
    set({ isLoading: true, error: null, isAuthenticated: false });

    try {
      const res = await axios.post<AuthApiResponse>(
        `https://api.grahak24.com/auth/taskuserauth/signup`,
        {
          fullName,
          username,
          password,
        },
      );

      const { token, userResponse } = res.data;

      await SecureStore.setItemAsync("token", token);
      await SecureStore.setItemAsync("userId", userResponse.userId);
      set({
        token,
        user: userResponse,
        isLoading: false,
        isAuthenticated: true,
      });
    } catch (err) {
      const message = isAxiosError(err)
        ? (err.response?.data?.message ?? "Signup failed")
        : "Signup failed";

      set({ error: message, isLoading: false });
      console.error(message);
      throw new Error("Failed To Signup");
    }
  },

  login: async ({ username, password }) => {
    set({ isLoading: true, error: null, isAuthenticated: false });

    try {
      const res = await axios.post<AuthApiResponse>(
        "https://api.grahak24.com/auth/taskuserauth/login",
        {
          username,
          password,
        },
      );

      const { token, userResponse } = res.data;

      await SecureStore.setItemAsync("token", token);
      await SecureStore.setItemAsync("userId", userResponse.userId);
      set({
        token,
        user: userResponse,
        isLoading: false,
        isAuthenticated: true,
      });
    } catch (err) {
      const message = isAxiosError(err)
        ? (err.response?.data?.message ?? "Login failed")
        : "Login failed";
      set({ error: message, isLoading: false });
      console.error(message);
      throw new Error("Login Failed");
    }
  },
  checkToken: async () => {
    set({ isLoading: true });

    const token = await SecureStore.getItemAsync("token");
    if (token) {
      // Optionally, verify token with API to get user info

      set({ token, isAuthenticated: true, isLoading: false });
    } else {
      set({ token: null, isAuthenticated: false, isLoading: false });
    }
  },
  logout: async () => {
    await SecureStore.deleteItemAsync("token");
    await SecureStore.deleteItemAsync("userId");
    set({ token: null, user: null, error: null, isAuthenticated: false });
  },
}));
