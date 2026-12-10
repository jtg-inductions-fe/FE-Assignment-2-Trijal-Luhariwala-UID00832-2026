import { Navigate, Outlet, useLocation } from 'react-router-dom';

import { ROUTES } from '@constant';
import { useAuth } from '@store';
import { hasFromLocation } from '@utils';

/**
 * Restricts guest-only routes to unauthenticated users.
 */
export const GuestRoute = () => {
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
