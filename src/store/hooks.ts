import { useDispatch, useSelector } from 'react-redux';

import {
    selectAuthToken,
    selectAuthUser,
    selectIsAuthenticated,
    selectIsLoggingOut,
    selectIsProfileLoading,
    selectProfileError,
} from './selectors/authSelector';
import type { AppDispatch, RootState } from './index';

export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();

/**
 * Returns the current authentication and profile refresh state from the store.
 * @returns Auth status, logged-in user, token, logout flag, and profile refresh status.
 */
export const useAuth = () => {
    const isAuthenticated = useAppSelector(selectIsAuthenticated);
    const user = useAppSelector(selectAuthUser);
    const token = useAppSelector(selectAuthToken);
    const isLoggingOut = useAppSelector(selectIsLoggingOut);
    const isProfileLoading = useAppSelector(selectIsProfileLoading);
    const profileError = useAppSelector(selectProfileError);

    return {
        isAuthenticated,
        user,
        token,
        isLoggingOut,
        isProfileLoading,
        profileError,
    };
};
