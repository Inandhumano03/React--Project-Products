import type{
    Permission,
    Role,
} from "./roles.types";

/* -------------------------------------------------------------------------- */
/*                               Permissions                                  */
/* -------------------------------------------------------------------------- */

export const PERMISSIONS: Permission[] = [

    /* Dashboard */

    {
        id: 1,
        name: "View Dashboard",
        description: "Access dashboard overview",
        module: "Dashboard",
    },

    /* Products */

    {
        id: 2,
        name: "View Products",
        description: "View products",
        module: "Products",
    },
    {
        id: 3,
        name: "Create Products",
        description: "Add new products",
        module: "Products",
    },
    {
        id: 4,
        name: "Update Products",
        description: "Edit products",
        module: "Products",
    },
    {
        id: 5,
        name: "Delete Products",
        description: "Delete products",
        module: "Products",
    },

    /* Orders */

    {
        id: 6,
        name: "View Orders",
        description: "View customer orders",
        module: "Orders",
    },
    {
        id: 7,
        name: "Update Orders",
        description: "Update order status",
        module: "Orders",
    },

    /* Inventory */

    {
        id: 8,
        name: "View Inventory",
        description: "View inventory",
        module: "Inventory",
    },
    {
        id: 9,
        name: "Manage Inventory",
        description: "Update stock",
        module: "Inventory",
    },

    /* Users */

    {
        id: 10,
        name: "View Users",
        description: "View users",
        module: "Users",
    },
    {
        id: 11,
        name: "Create Users",
        description: "Create users",
        module: "Users",
    },
    {
        id: 12,
        name: "Update Users",
        description: "Edit users",
        module: "Users",
    },
    {
        id: 13,
        name: "Delete Users",
        description: "Delete users",
        module: "Users",
    },

    /* Roles */

    {
        id: 14,
        name: "Manage Roles",
        description: "Create and edit roles",
        module: "Roles",
    },

];

/* -------------------------------------------------------------------------- */
/*                                 Mock Roles                                 */
/* -------------------------------------------------------------------------- */

export const ROLES: Role[] = [

    {
        id: 1,
        name: "Admin",
        description:
            "Full access to all modules and permissions.",

        permissions: PERMISSIONS,

        userCount: 2,

        createdAt: "2026-01-01",

        updatedAt: "2026-07-20",
    },

    {
        id: 2,
        name: "Manager",
        description:
            "Manage products, orders and inventory.",

        permissions: PERMISSIONS.filter(
            (permission) =>
                [
                    1,
                    2,
                    3,
                    4,
                    6,
                    7,
                    8,
                    9,
                ].includes(permission.id)
        ),

        userCount: 5,

        createdAt: "2026-02-10",

        updatedAt: "2026-07-18",
    },

    {
        id: 3,
        name: "Customer",
        description:
            "Can browse products and place orders.",

        permissions: PERMISSIONS.filter(
            (permission) =>
                [1, 2, 6].includes(
                    permission.id
                )
        ),

        userCount: 42,

        createdAt: "2026-03-05",

        updatedAt: "2026-07-15",
    },

];

/* -------------------------------------------------------------------------- */
/*                             Module Badge Colors                            */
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
/*                              Helper Arrays                                 */
/* -------------------------------------------------------------------------- */

export const ROLE_NAMES = [
    "Admin",
    "Manager",
    "Customer",
];

/* -------------------------------------------------------------------------- */
/*                              Helper Functions                              */
/* -------------------------------------------------------------------------- */

export const getPermissionCount = (
    role: Role
): number => role.permissions.length;

export const hasPermission = (
    role: Role,
    permissionName: string
): boolean =>
    role.permissions.some(
        (permission) =>
            permission.name === permissionName
    );

export const groupPermissions = (
    permissions: Permission[]
) => {

    return permissions.reduce(
        (
            groups,
            permission
        ) => {

            if (
                !groups[permission.module]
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