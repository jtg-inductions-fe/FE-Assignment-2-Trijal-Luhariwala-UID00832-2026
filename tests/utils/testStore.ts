import { configureStore } from '@reduxjs/toolkit';

import { authReducer, type AuthState } from '../../src/store/slices/authSlice';
import { baseAuthState } from '../fixtures/auth.fixtures';

export const makeAuthStore = (overrides?: Partial<AuthState>) =>
    configureStore({
        reducer: { auth: authReducer },
        preloadedState: {
            auth: { ...baseAuthState, ...overrides },
        },
    });
