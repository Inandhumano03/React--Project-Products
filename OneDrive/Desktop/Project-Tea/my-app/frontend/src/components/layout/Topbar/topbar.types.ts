// import type{ LucideIcon } from "lucide-react";

/* -------------------------------------------------------------------------- */
/*                               Notification                                 */
/* -------------------------------------------------------------------------- */

export interface NotificationItem {
    id: number;
    title: string;
    description: string;
    time: string;
    read: boolean;
}

/* -------------------------------------------------------------------------- */
/*                              Admin Profile                                 */
/* -------------------------------------------------------------------------- */

export interface AdminProfile {
    name: string;
    email: string;
    role: string;
    avatar?: string;
}

/* -------------------------------------------------------------------------- */
/*                              Component Props                               */
/* -------------------------------------------------------------------------- */

export interface SearchBarProps {
    placeholder?: string;
    onSearch?: (value: string) => void;
}

export interface NotificationButtonProps {
    notifications: NotificationItem[];
}

export interface AdminProfileProps {
    profile: AdminProfile;
}

export interface TopbarProps {
    title?: string;
}