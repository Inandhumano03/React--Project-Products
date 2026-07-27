import type{ ReactNode } from "react";

/* -------------------------------------------------------------------------- */
/*                                   Enums                                    */
/* -------------------------------------------------------------------------- */

export type UserRole =
    | "Admin"
    | "Manager"
    | "Customer";

export type UserStatus =
    | "Active"
    | "Inactive"
    | "Suspended";

/* -------------------------------------------------------------------------- */
/*                                    User                                    */
/* -------------------------------------------------------------------------- */

export interface User {
    id: number;

    firstName: string;

    lastName: string;

    email: string;

    phone: string;

    avatar: string;

    role: UserRole;

    status: UserStatus;

    joinedDate: string;

    lastLogin: string;
}

/* -------------------------------------------------------------------------- */
/*                                  Filters                                   */
/* -------------------------------------------------------------------------- */

export interface UserFilters {
    search: string;

    role: UserRole | "All";

    status: UserStatus | "All";
}

/* -------------------------------------------------------------------------- */
/*                                   Sorting                                  */
/* -------------------------------------------------------------------------- */

export type UserSortBy =
    | "name"
    | "role"
    | "latest";

/* -------------------------------------------------------------------------- */
/*                              Table Components                              */
/* -------------------------------------------------------------------------- */

export interface UserTableProps {
    users: User[];

    loading?: boolean;

    onView: (
        user: User
    ) => void;

    onEdit: (
        user: User
    ) => void;

    onDelete: (
        user: User
    ) => void;
}

export interface UserRowProps {
    user: User;

    onView: (
        user: User
    ) => void;

    onEdit: (
        user: User
    ) => void;

    onDelete: (
        user: User
    ) => void;
}

/* -------------------------------------------------------------------------- */
/*                                Form Modal                                  */
/* -------------------------------------------------------------------------- */

export interface UserFormModalProps {
    open: boolean;

    user?: User | null;

    onClose: () => void;

    onSubmit: (
        user: User
    ) => void;
}

/* -------------------------------------------------------------------------- */
/*                              Details Drawer                                */
/* -------------------------------------------------------------------------- */

export interface UserDetailsDrawerProps {
    open: boolean;

    user?: User | null;

    onClose: () => void;
}

/* -------------------------------------------------------------------------- */
/*                              Delete Dialog                                 */
/* -------------------------------------------------------------------------- */

export interface DeleteUserDialogProps {
    open: boolean;

    user?: User | null;

    onClose: () => void;

    onConfirm: () => void;
}

/* -------------------------------------------------------------------------- */
/*                                 Toolbar                                    */
/* -------------------------------------------------------------------------- */

export interface UserToolbarProps {
    filters: UserFilters;

    sortBy: UserSortBy;

    onSearchChange: (
        value: string
    ) => void;

    onRoleChange: (
        role: UserRole | "All"
    ) => void;

    onStatusChange: (
        status: UserStatus | "All"
    ) => void;

    onSortChange: (
        sort: UserSortBy
    ) => void;
}

/* -------------------------------------------------------------------------- */
/*                                  Actions                                   */
/* -------------------------------------------------------------------------- */

export interface UserAction {
    label: string;

    icon?: ReactNode;

    onClick: () => void;
}