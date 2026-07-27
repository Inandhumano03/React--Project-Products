import type{
    Permission,
} from "./permissions.types";

/* -------------------------------------------------------------------------- */
/*                                   Modules                                  */
/* -------------------------------------------------------------------------- */

export const MODULES = [
    "Dashboard",
    "Products",
    "Orders",
    "Inventory",
    "Users",
    "Roles",
];

/* -------------------------------------------------------------------------- */
/*                                   Actions                                  */
/* -------------------------------------------------------------------------- */

export const ACTIONS = [
    "View",
    "Create",
    "Update",
    "Delete",
    "Manage",
];

/* -------------------------------------------------------------------------- */
/*                              Module Badge Styles                           */
/* -------------------------------------------------------------------------- */

export const MODULE_STYLES: Record<
    string,
    {
        bg: string;
        text: string;
    }
> = {

    Dashboard: {
        bg: "bg-indigo-500/10",
        text: "text-indigo-400",
    },

    Products: {
        bg: "bg-blue-500/10",
        text: "text-blue-400",
    },

    Orders: {
        bg: "bg-green-500/10",
        text: "text-green-400",
    },

    Inventory: {
        bg: "bg-yellow-500/10",
        text: "text-yellow-400",
    },

    Users: {
        bg: "bg-purple-500/10",
        text: "text-purple-400",
    },

    Roles: {
        bg: "bg-red-500/10",
        text: "text-red-400",
    },

};

/* -------------------------------------------------------------------------- */
/*                              Mock Permissions                              */
/* -------------------------------------------------------------------------- */

export const PERMISSIONS: Permission[] = [

    {
        id: 1,
        name: "View Dashboard",
        description: "Access dashboard overview.",
        module: "Dashboard",
        action: "View",
        roleCount: 3,
        createdAt: "2026-01-01",
        updatedAt: "2026-07-20",
    },

    {
        id: 2,
        name: "View Products",
        description: "View all products.",
        module: "Products",
        action: "View",
        roleCount: 3,
        createdAt: "2026-01-01",
        updatedAt: "2026-07-20",
    },

    {
        id: 3,
        name: "Create Products",
        description: "Create new products.",
        module: "Products",
        action: "Create",
        roleCount: 2,
        createdAt: "2026-01-01",
        updatedAt: "2026-07-20",
    },

    {
        id: 4,
        name: "Update Products",
        description: "Edit existing products.",
        module: "Products",
        action: "Update",
        roleCount: 2,
        createdAt: "2026-01-01",
        updatedAt: "2026-07-20",
    },

    {
        id: 5,
        name: "Delete Products",
        description: "Delete products.",
        module: "Products",
        action: "Delete",
        roleCount: 1,
        createdAt: "2026-01-01",
        updatedAt: "2026-07-20",
    },

    {
        id: 6,
        name: "View Orders",
        description: "Access customer orders.",
        module: "Orders",
        action: "View",
        roleCount: 3,
        createdAt: "2026-01-01",
        updatedAt: "2026-07-20",
    },

    {
        id: 7,
        name: "Update Orders",
        description: "Update order status.",
        module: "Orders",
        action: "Update",
        roleCount: 2,
        createdAt: "2026-01-01",
        updatedAt: "2026-07-20",
    },

    {
        id: 8,
        name: "View Inventory",
        description: "View inventory details.",
        module: "Inventory",
        action: "View",
        roleCount: 2,
        createdAt: "2026-01-01",
        updatedAt: "2026-07-20",
    },

    {
        id: 9,
        name: "Manage Inventory",
        description: "Manage stock levels.",
        module: "Inventory",
        action: "Manage",
        roleCount: 2,
        createdAt: "2026-01-01",
        updatedAt: "2026-07-20",
    },

    {
        id: 10,
        name: "View Users",
        description: "View all users.",
        module: "Users",
        action: "View",
        roleCount: 2,
        createdAt: "2026-01-01",
        updatedAt: "2026-07-20",
    },

    {
        id: 11,
        name: "Create Users",
        description: "Create new users.",
        module: "Users",
        action: "Create",
        roleCount: 1,
        createdAt: "2026-01-01",
        updatedAt: "2026-07-20",
    },

    {
        id: 12,
        name: "Update Users",
        description: "Edit user accounts.",
        module: "Users",
        action: "Update",
        roleCount: 1,
        createdAt: "2026-01-01",
        updatedAt: "2026-07-20",
    },

    {
        id: 13,
        name: "Delete Users",
        description: "Remove user accounts.",
        module: "Users",
        action: "Delete",
        roleCount: 1,
        createdAt: "2026-01-01",
        updatedAt: "2026-07-20",
    },

    {
        id: 14,
        name: "Manage Roles",
        description: "Create and modify roles.",
        module: "Roles",
        action: "Manage",
        roleCount: 1,
        createdAt: "2026-01-01",
        updatedAt: "2026-07-20",
    },

];

/* -------------------------------------------------------------------------- */
/*                              Helper Functions                              */
/* -------------------------------------------------------------------------- */

export const groupByModule = (
    permissions: Permission[]
) => {

    return permissions.reduce(
        (
            groups,
            permission
        ) => {

            if (
                !groups[
                    permission.module
                ]
            ) {

                groups[
                    permission.module
                ] = [];

            }

            groups[
                permission.module
            ].push(permission);

            return groups;

        },
        {} as Record<
            string,
            Permission[]
        >
    );

};

export const getModuleStyle = (
    module: string
) => {

    return (
        MODULE_STYLES[module] ?? {
            bg: "bg-gray-500/10",
            text: "text-gray-400",
        }
    );

};

export const getPermissionCount = (
    permissions: Permission[]
): number => permissions.length;

export const getRoleCount = (
    permission: Permission
): number => permission.roleCount;

export const getModules = (): string[] =>
    MODULES;

export const getActions = (): string[] =>
    ACTIONS;