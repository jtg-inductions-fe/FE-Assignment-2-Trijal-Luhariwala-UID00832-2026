import { useEffect, useState } from 'react';

import { useLocation, useNavigate } from 'react-router-dom';

import { Navbar } from '@components';
import { ROUTES } from '@constant';
import { clearLoggingOut, logout, useAppDispatch, useAuth } from '@store';

/**
 * Container managing navigation bar state, mobile drawer, and logout flow.
 *
 * State: Tracks mobileOpen to toggle the mobile navigation drawer.
 * Router: Uses useLocation and useNavigate to watch the active path and redirect on logout.
 * Auth: Reads isAuthenticated and isLoggingOut from useAuth.
 * Dispatch: Uses useAppDispatch to dispatch logout and clearLoggingOut.
 * Effects: Clears isLoggingOut once navigation reaches ROUTES.HOME.
 * Handlers: handleOpenDrawer, handleCloseDrawer, handleLogout.
 * Renders: <Navbar /> with auth status, drawer state, and action handlers.
 */
export const NavbarContainer = () => {
    const [mobileOpen, setMobileOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    const { isAuthenticated, isLoggingOut } = useAuth();

    useEffect(() => {
        if (isLoggingOut && location.pathname === ROUTES.HOME) {
            dispatch(clearLoggingOut());
        }
    }, [dispatch, isLoggingOut, location.pathname]);

    const handleOpenDrawer = () => {
        setMobileOpen(true);
    };

    const handleCloseDrawer = () => {
        setMobileOpen(false);
    };

    const handleLogout = () => {
        dispatch(logout());
        void navigate(ROUTES.HOME, { replace: true });
    };

    return (
        <Navbar
            isAuthenticated={isAuthenticated}
            mobileOpen={mobileOpen}
            onOpenDrawer={handleOpenDrawer}
            onCloseDrawer={handleCloseDrawer}
            onLogout={handleLogout}
        />
    );
};
