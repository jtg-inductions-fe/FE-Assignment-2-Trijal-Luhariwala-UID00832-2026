import { useEffect, useState } from 'react';

import { useLocation, useNavigate } from 'react-router-dom';

import { Navbar } from '@components';
import { ROUTES } from '@constant';
import { clearLoggingOut, logout, useAppDispatch, useAuth } from '@store';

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
