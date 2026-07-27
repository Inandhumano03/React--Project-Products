import type{ LucideIcon } from "lucide-react";
import type{ ReactNode } from "react";

/* -------------------------------------------------------------------------- */
/*                               Sidebar Menu                                 */
/* -------------------------------------------------------------------------- */

export interface SidebarMenuItem {
    id: number;
    title: string;
    path: string;
    icon: LucideIcon;
    badge?: number | string;
    disabled?: boolean;
}

/* -------------------------------------------------------------------------- */
/*                              Sidebar Footer                                */
/* -------------------------------------------------------------------------- */

export interface SidebarFooterItem {
    id: number;
    title: string;
    icon: LucideIcon;
    path?: string;
    onClick?: () => void;
}

/* -------------------------------------------------------------------------- */
/*                           Floating Decoration                              */
/* -------------------------------------------------------------------------- */

export interface SidebarDecoration {
    id: number;
    icon: ReactNode;
    className: string;
}

/* -------------------------------------------------------------------------- */
/*                              Component Props                               */
/* -------------------------------------------------------------------------- */

export interface SidebarProps {
    collapsed?: boolean;
}

export interface SidebarLogoProps {
    collapsed?: boolean;
}

export interface SidebarNavProps {
    items: SidebarMenuItem[];
    collapsed?: boolean;
}

export interface SidebarItemProps {
    item: SidebarMenuItem;
    collapsed?: boolean;
}

export interface SidebarFooterProps {
    footerItems: SidebarFooterItem[];
    collapsed?: boolean;
}

export interface SidebarItemType {
    label: string;
    icon: LucideIcon;
    path: string;
    badge?: string | number;
}

export interface SidebarGroupType {
    title: string;
    items: SidebarItemType[];
}