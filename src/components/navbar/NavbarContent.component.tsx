import { Link } from 'react-router-dom';

import { ROUTES } from '@constant';

import { AuthActionButton, StyledNavLink } from './Navbar.styles';
import type { NavContentProps } from './Navbar.types';
import { NAVBAR_BUTTON_LABEL } from './NavbarContent.constants';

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
                    {NAVBAR_BUTTON_LABEL.LOGOUT}
                </AuthActionButton>
            ) : (
                <AuthActionButton
                    component={Link}
                    to={ROUTES.LOGIN}
                    variant="outlined"
                    fullWidth={fullWidthAction}
                    onClick={onItemClick}
                >
                    {NAVBAR_BUTTON_LABEL.LOGIN}
                </AuthActionButton>
            )}
        </>
    );
};
