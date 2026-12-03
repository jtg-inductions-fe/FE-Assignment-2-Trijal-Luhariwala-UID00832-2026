export interface NavbarProps {
    isAuthenticated: boolean;
    mobileOpen: boolean;
    onOpenDrawer: () => void;
    onCloseDrawer: () => void;
    onLogout: () => void;
}

export interface NavItem {
    label: string;
    path: string;
}

export interface NavContentProps {
    navItems: readonly NavItem[];
    isAuthenticated: boolean;
    onLogout: () => void;
    onItemClick?: () => void;
    fullWidthAction?: boolean;
}
