import type{ ReactNode } from "react";

/* -------------------------------------------------------------------------- */
/*                                 Permissions                                */
/* -------------------------------------------------------------------------- */

export interface Permission {
    id: number;

    name: string;

    description: string;

    module: string;
}

/* -------------------------------------------------------------------------- */
/*                                    Role                                    */
/* -------------------------------------------------------------------------- */

export interface Role {
    id: number;

    name: string;

    description: string;

    permissions: Permission[];

    userCount: number;

    createdAt: string;

    updatedAt: string;
}

/* -------------------------------------------------------------------------- */
/*                                  Filters                                   */
/* -------------------------------------------------------------------------- */

export interface RoleFilters {
    search: string;
}

/* -------------------------------------------------------------------------- */
/*                                   Sorting                                  */
/* -------------------------------------------------------------------------- */

export type RoleSortBy =
    | "name"
    | "users"
    | "latest";

/* -------------------------------------------------------------------------- */
/*                              Table Components                              */
/* -------------------------------------------------------------------------- */

export interface RoleTableProps {
    roles: Role[];

    loading?: boolean;

    onView: (
        role: Role
    ) => void;

    onEdit: (
        role: Role
    ) => void;

    onDelete: (
        role: Role
    ) => void;
}

export interface RoleRowProps {
    role: Role;

    onView: (
        role: Role
    ) => void;

    onEdit: (
        role: Role
    ) => void;

    onDelete: (
        role: Role
    ) => void;
}

/* -------------------------------------------------------------------------- */
/*                                Form Modal                                  */
/* -------------------------------------------------------------------------- */

export interface RoleFormData {
    name: string;
    description: string;
    permissions: Permission[];
}

export interface RoleFormModalProps {
    open: boolean;
    role?: Role | null;
    onClose: () => void;
    onSubmit: (data: RoleFormData) => void;
}

/* -------------------------------------------------------------------------- */
/*                              Permissions Drawer                            */
/* -------------------------------------------------------------------------- */

export interface RolePermissionsDrawerProps {
    open: boolean;

    role?: Role | null;

    onClose: () => void;
}

/* -------------------------------------------------------------------------- */
/*                               Delete Dialog                                */
/* -------------------------------------------------------------------------- */

export interface DeleteRoleDialogProps {
    open: boolean;

    role?: Role | null;

    onClose: () => void;

    onConfirm: () => void;
}

/* -------------------------------------------------------------------------- */
/*                                  Toolbar                                   */
/* -------------------------------------------------------------------------- */

export interface RoleToolbarProps {
    filters: RoleFilters;

    sortBy: RoleSortBy;

    onSearchChange: (
        value: string
    ) => void;

    onSortChange: (
        sort: RoleSortBy
    ) => void;
}

/* -------------------------------------------------------------------------- */
/*                                  Actions                                   */
/* -------------------------------------------------------------------------- */

export interface RoleAction {
    label: string;

    icon?: ReactNode;

    onClick: () => void;
}