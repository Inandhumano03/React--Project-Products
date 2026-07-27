import type{ LucideIcon } from "lucide-react";
import type{ ReactNode } from "react";

/* -------------------------------------------------------------------------- */
/*                                 Navigation                                 */
/* -------------------------------------------------------------------------- */

export interface DashboardNavItem {
    id: number;

    label: string;

    path: string;

    icon: LucideIcon;

    badge?: number | string;

    children?: DashboardNavItem[];

    roles?: string[];

    disabled?: boolean;
}

/* -------------------------------------------------------------------------- */
/*                                  Sidebar                                   */
/* -------------------------------------------------------------------------- */

export interface SidebarProps {
    collapsed: boolean;

    onToggle: () => void;
}

/* -------------------------------------------------------------------------- */
/*                                   Header                                   */
/* -------------------------------------------------------------------------- */

export interface DashboardHeaderProps {
    title: string;

    subtitle?: string;

    action?: ReactNode;
}

/* -------------------------------------------------------------------------- */
/*                                 Breadcrumb                                 */
/* -------------------------------------------------------------------------- */

export interface BreadcrumbItem {
    label: string;

    href?: string;
}

export interface DashboardBreadcrumbProps {
    items: BreadcrumbItem[];
}

/* -------------------------------------------------------------------------- */
/*                                   Search                                   */
/* -------------------------------------------------------------------------- */

export interface DashboardSearchProps {
    value: string;

    onChange: (value: string) => void;

    placeholder?: string;
}

/* -------------------------------------------------------------------------- */
/*                               Notifications                                */
/* -------------------------------------------------------------------------- */

export interface DashboardNotification {
    id: number;

    title: string;

    description: string;

    time: string;

    read: boolean;
}

/* -------------------------------------------------------------------------- */
/*                                   Profile                                  */
/* -------------------------------------------------------------------------- */

export interface DashboardProfile {
    id: number;

    name: string;

    email: string;

    avatar: string;

    role: string;
}

/* -------------------------------------------------------------------------- */
/*                                   Stats                                    */
/* -------------------------------------------------------------------------- */

export interface DashboardStat {
    title: string;

    value: number | string;

    icon: LucideIcon;

    color: string;

    change?: string;

    trend?: "up" | "down";
}