import type{ ReactNode } from "react";

/* -------------------------------------------------------------------------- */
/*                                  Permission                                */
/* -------------------------------------------------------------------------- */

export interface Permission {
    id: number;

    name: string;

    description: string;

    module: string;

    action: string;

    roleCount: number;

    createdAt: string;

    updatedAt: string;
}

/* -------------------------------------------------------------------------- */
/*                                Permission Form                             */
/* -------------------------------------------------------------------------- */

export interface PermissionFormData {
    name: string;

    description: string;

    module: string;

    action: string;
}

/* -------------------------------------------------------------------------- */
/*                                   Filters                                  */
/* -------------------------------------------------------------------------- */

export interface PermissionFilters {
    search: string;

    module: string;
}

/* -------------------------------------------------------------------------- */
/*                                   Sorting                                  */
/* -------------------------------------------------------------------------- */

export type PermissionSortBy =
    | "name"
    | "module"
    | "roles"
    | "latest";

/* -------------------------------------------------------------------------- */
/*                                Table Props                                 */
/* -------------------------------------------------------------------------- */

export interface PermissionTableProps {
    permissions: Permission[];

    loading?: boolean;

    onView: (
        permission: Permission
    ) => void;

    onEdit: (
        permission: Permission
    ) => void;

    onDelete: (
        permission: Permission
    ) => void;
}

export interface PermissionRowProps {
    permission: Permission;

    onView: (
        permission: Permission
    ) => void;

    onEdit: (
        permission: Permission
    ) => void;

    onDelete: (
        permission: Permission
    ) => void;
}

/* -------------------------------------------------------------------------- */
/*                              Details Drawer                                */
/* -------------------------------------------------------------------------- */

export interface PermissionDetailsDrawerProps {
    open: boolean;

    permission?: Permission | null;

    onClose: () => void;
}

/* -------------------------------------------------------------------------- */
/*                                Form Modal                                  */
/* -------------------------------------------------------------------------- */

export interface PermissionFormModalProps {
    open: boolean;

    permission?: Permission | null;

    onClose: () => void;

    onSubmit: (
        data: PermissionFormData
    ) => void;
}

/* -------------------------------------------------------------------------- */
/*                               Delete Dialog                                */
/* -------------------------------------------------------------------------- */

export interface DeletePermissionDialogProps {
    open: boolean;

    permission?: Permission | null;

    onClose: () => void;

    onConfirm: () => void;
}

/* -------------------------------------------------------------------------- */
/*                                  Toolbar                                   */
/* -------------------------------------------------------------------------- */

export interface PermissionToolbarProps {
    filters: PermissionFilters;

    sortBy: PermissionSortBy;

    onSearchChange: (
        value: string
    ) => void;

    onModuleChange: (
        module: string
    ) => void;

    onSortChange: (
        sort: PermissionSortBy
    ) => void;
}

/* -------------------------------------------------------------------------- */
/*                                   Actions                                  */
/* -------------------------------------------------------------------------- */

export interface PermissionAction {
    label: string;

    icon?: ReactNode;

    onClick: () => void;
}
