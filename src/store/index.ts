import { configureStore, createListenerMiddleware } from '@reduxjs/toolkit';

import { STORAGE_KEYS } from '@constant';
import { setUnauthorizedHandler } from '@services';

import {
    authReducer,
    clearLoggingOut,
    logout,
    setCredentials,
} from './slices/authSlice';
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

export const store = configureStore({
    reducer: {
        user: userReducer,
        auth: authReducer,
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
    clearLoggingOut,
    clearSearch,
    clearUserDetail,
    fetchUserDetail,
    logout,
    searchGitHubUsers,
    setCredentials,
    toggleFollowUser,
};
export {
    useAppDispatch,
    useAppSelector,
    useAuth,
    useDebouncedValue,
    useUserSearch,
} from './hooks';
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
