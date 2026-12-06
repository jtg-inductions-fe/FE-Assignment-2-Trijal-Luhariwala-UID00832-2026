import {
    createAsyncThunk,
    createSlice,
    type PayloadAction,
} from '@reduxjs/toolkit';
import axios from 'axios';

import { ERROR_MESSAGES, STORAGE_KEYS } from '@constant';
import { ApiError, fetchAuthenticatedUser } from '@services';

import type { User } from '@types';

export interface AuthState {
    token: string | null;
    user: User | null;
    isLoggingOut: boolean;
    isProfileLoading: boolean;
    profileError: string | null;
    profileRequestId: string | null;
}
// Assignment requirement: keep PAT and user info in localStorage since this is a frontend-only app.
// In production, storing session tokens in an HttpOnly, Secure cookie is preferred for protection against XSS attacks which might make user PAT visible to other sites.
const readStoredUser = (): User | null => {
    const rawUser = localStorage.getItem(STORAGE_KEYS.AUTH_USER);
    if (!rawUser) {
        return null;
    }

    try {
        return JSON.parse(rawUser) as User;
    } catch {
        localStorage.removeItem(STORAGE_KEYS.AUTH_USER);
        return null;
    }
};

const initialState: AuthState = {
    token: localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN),
    user: readStoredUser(),
    isLoggingOut: false,
    isProfileLoading: false,
    profileError: null,
    profileRequestId: null,
};

interface CredentialsPayload {
    token: string;
    user: User;
}

export const refreshAuthUser = createAsyncThunk<
    User,
    void,
    { rejectValue: string }
>('auth/refreshUser', async (_, { signal, rejectWithValue }) => {
    try {
        return await fetchAuthenticatedUser(undefined, signal);
    } catch (err) {
        if (axios.isCancel(err)) {
            throw err;
        }

        return rejectWithValue(
            err instanceof ApiError ? err.message : ERROR_MESSAGES.GENERIC,
        );
    }
});

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setCredentials: (state, action: PayloadAction<CredentialsPayload>) => {
            state.token = action.payload.token;
            state.user = action.payload.user;
            state.isLoggingOut = false;
            state.profileError = null;
        },
        logout: (state) => {
            state.token = null;
            state.user = null;
            state.isLoggingOut = true;
            state.isProfileLoading = false;
            state.profileError = null;
            state.profileRequestId = null;
        },
        clearLoggingOut: (state) => {
            state.isLoggingOut = false;
        },
        clearProfileError(state) {
            state.profileError = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(refreshAuthUser.fulfilled, (state, action) => {
                if (state.profileRequestId !== action.meta.requestId) {
                    return;
                }
                state.isProfileLoading = false;
                state.profileRequestId = null;
                state.user = action.payload;
            })
            .addCase(refreshAuthUser.pending, (state, action) => {
                state.isProfileLoading = true;
                state.profileError = null;
                state.profileRequestId = action.meta.requestId;
            })
            .addCase(refreshAuthUser.rejected, (state, action) => {
                if (state.profileRequestId !== action.meta.requestId) {
                    return;
                }
                state.isProfileLoading = false;
                state.profileRequestId = null;

                if (action.meta.aborted) {
                    return;
                }
                state.profileError = action.payload ?? ERROR_MESSAGES.GENERIC;
            });
    },
});

export const { setCredentials, logout, clearLoggingOut, clearProfileError } =
    authSlice.actions;
export const authReducer = authSlice.reducer;
