import { Navigate, Outlet, useLocation } from 'react-router-dom';

import { ROUTES } from '@constant';
import { useAuth } from '@store';

const hasFromLocation = (
    state: unknown,
): state is { from: { pathname: string; search?: string } } =>
    typeof state === 'object' &&
    state !== null &&
    'from' in state &&
    typeof state.from === 'object' &&
    state.from !== null &&
    'pathname' in state.from &&
    typeof state.from.pathname === 'string';

/**
 * Restricts guest-only routes to unauthenticated users.
 */
export const GuestRoutes = () => {
    const location = useLocation();
    const { isAuthenticated } = useAuth();

    if (isAuthenticated) {
        return (
            <Navigate
                to={
                    hasFromLocation(location.state)
                        ? location.state.from
                        : ROUTES.HOME
                }
                replace
            />
        );
    }

    return <Outlet />;
};
