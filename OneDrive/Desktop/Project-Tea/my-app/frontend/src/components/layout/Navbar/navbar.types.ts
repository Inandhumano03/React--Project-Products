import type { ReactNode } from "react";

/**
 * Navigation link item
 */
export interface NavLinkItem {
    label: string;
    path: string;
    icon?: ReactNode;
}
export interface NavLinksProps {
    links: NavLinkItem[];
    mobile?: boolean;
}
/**
 * Logged-in user
 */
export interface NavbarUser {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
    avatar?: string;

    roleId: number;
    role: string;
}

/**
 * Navbar component props
 */
export interface NavbarProps {
    transparent?: boolean;
}

/**
 * Navigation links props
 */
export interface NavbarActionsProps {
    user: NavbarUser | null;

    cartCount?: number;

    wishlistCount?: number;

    onWishlistClick?: () => void;
}

/**
 * Navbar action section
 */
export interface NavbarActionsProps {
    user: NavbarUser | null;
    cartCount?: number;
    onWishListClick?: () => void;
}

/**
 * Profile dropdown
 */
export interface ProfileDropdownProps {
  user: NavbarUser;
  onLogout: () => void | Promise<void>;
}

/**
 * Logo
 */
export interface LogoProps {
    compact?: boolean;
    className?: string;
}

/**
 * Mobile Menu
 */
export interface MobileMenuProps {
    open: boolean;
    onClose: () => void;
    user: NavbarUser | null;
    cartCount?: number;
    onWishlistClick?: () => void;
}
export interface NavLinksProps {
    links: NavLinkItem[];
    mobile?: boolean;
    onNavigate?: () => void;
}