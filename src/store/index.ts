import { configureStore, createListenerMiddleware } from '@reduxjs/toolkit';

import { STORAGE_KEYS } from '@constant';
import { setUnauthorizedHandler } from '@services';

import {
    authReducer,
    clearLoggingOut,
    clearProfileError,
    logout,
    refreshAuthUser,
    setCredentials,
} from './slices/authSlice';
import {
    dismissSuggestion,
    fetchSuggestionsBatch,
    refreshSuggestions,
    suggestionsReducer,
} from './slices/suggestionsSlice';
import {
    clearSearch,
    clearUserDetail,
    fetchUserDetail,
    searchGitHubUsers,
    toggleFollowUser,
    userReducer,
} from './slices/userSlice';

// Assignment requirement: keep PAT and user info in localStorage since this is a frontend-only app.
// In production, storing session tokens in an HttpOnly, Secure cookie is preferred for protection against XSS attacks which might make user PAT visible to other sites.
const authListenerMiddleware = createListenerMiddleware();

authListenerMiddleware.startListening({
    actionCreator: setCredentials,
    effect: (action) => {
        localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, action.payload.token);
        localStorage.setItem(
            STORAGE_KEYS.AUTH_USER,
            JSON.stringify(action.payload.user),
        );
    },
});

authListenerMiddleware.startListening({
    actionCreator: logout,
    effect: () => {
        localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
        localStorage.removeItem(STORAGE_KEYS.AUTH_USER);
    },
});

authListenerMiddleware.startListening({
    actionCreator: refreshAuthUser.fulfilled,
    effect: (_action, listenerApi) => {
        const state = listenerApi.getState() as RootState;
        const { token, user } = state.auth;

        if (!token || !user) {
            return;
        }
        localStorage.setItem(STORAGE_KEYS.AUTH_USER, JSON.stringify(user));
    },
});

export const store = configureStore({
    reducer: {
        user: userReducer,
        auth: authReducer,
        suggestions: suggestionsReducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().prepend(authListenerMiddleware.middleware),
});

setUnauthorizedHandler(() => {
    store.dispatch(logout());
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export {
    authReducer,
    clearLoggingOut,
    clearProfileError,
    clearSearch,
    clearUserDetail,
    dismissSuggestion,
    fetchSuggestionsBatch,
    fetchUserDetail,
    logout,
    refreshAuthUser,
    refreshSuggestions,
    searchGitHubUsers,
    setCredentials,
    toggleFollowUser,
};
export { useAppDispatch, useAppSelector, useAuth } from './hooks';
export {
    selectAuthToken,
    selectAuthUser,
    selectIsAuthenticated,
    selectIsLoggingOut,
} from './selectors/authSelector';
export {
    selectSearchTotalPages,
    selectUserDetail,
    selectUserSearch,
} from './selectors/userSelector';
export { type AuthState } from './slices/authSlice';
