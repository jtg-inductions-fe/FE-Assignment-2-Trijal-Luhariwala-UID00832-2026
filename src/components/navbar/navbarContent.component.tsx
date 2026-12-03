import { Link } from 'react-router-dom';

import { ROUTES } from '@constant';

import { AuthActionButton, StyledNavLink } from './navbar.styles';
import type { NavContentProps } from './navbar.types';

export const NavbarContent = ({
    navItems,
    isAuthenticated,
    onLogout,
    onItemClick,
    fullWidthAction = false,
}: NavContentProps) => {
    const handleLogoutClick = () => {
        onItemClick?.();
        onLogout();
    };

    return (
        <>
            {navItems.map((item) => (
                <StyledNavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === ROUTES.HOME}
                    onClick={onItemClick}
                >
                    {item.label}
                </StyledNavLink>
            ))}

            {isAuthenticated ? (
                <AuthActionButton
                    variant="outlined"
                    fullWidth={fullWidthAction}
                    onClick={handleLogoutClick}
                >
                    Logout
                </AuthActionButton>
            ) : (
                <AuthActionButton
                    component={Link}
                    to={ROUTES.LOGIN}
                    variant="outlined"
                    fullWidth={fullWidthAction}
                    onClick={onItemClick}
                >
                    Login
                </AuthActionButton>
            )}
        </>
    );
};
