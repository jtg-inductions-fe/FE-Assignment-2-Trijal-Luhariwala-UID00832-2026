import { useDispatch, useSelector } from 'react-redux';

import {
    selectAuthToken,
    selectAuthUser,
    selectIsAuthenticated,
    selectIsLoggingOut,
} from './selectors/authSelector';
import type { AppDispatch, RootState } from './index';

export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();

/**
 * Returns the current authentication state from the store.
 * @returns Auth status, logged-in user, token, and logout flag.
 */
export const useAuth = () => {
    const isAuthenticated = useAppSelector(selectIsAuthenticated);
    const user = useAppSelector(selectAuthUser);
    const token = useAppSelector(selectAuthToken);
    const isLoggingOut = useAppSelector(selectIsLoggingOut);
    return { isAuthenticated, user, token, isLoggingOut };
};
