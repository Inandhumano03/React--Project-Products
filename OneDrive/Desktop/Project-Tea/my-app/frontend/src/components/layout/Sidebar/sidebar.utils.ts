import {
    BarChart3,
    LayoutDashboard,
    LogOut,
    Package,
    Settings,
    ShoppingBag,
    Star,
} from "lucide-react";

import type{
    SidebarFooterItem,
    SidebarMenuItem,
} from "./sidebar.types";

/* -------------------------------------------------------------------------- */
/*                               Sidebar Menu                                 */
/* -------------------------------------------------------------------------- */

export const SIDEBAR_MENU: SidebarMenuItem[] = [
    // {
    //     id: 1,
    //     title: "Dashboard",
    //     path: "/dashboard",
    //     icon: LayoutDashboard,
    // },
    {
        id: 2,
        title: "Products",
        path: "/dashboard/products",
        icon: Package,
    },
    // // {
    // //     id: 3,
    // //     title: "Categories",
    // //     path: "/admin/categories",
    // //     icon: Tags,
    // // },
    // // {
    // //     id: 4,
    // //     title: "Orders",
    // //     path: "/admin/orders",
    // //     icon: ShoppingBag,
    // //     badge: 12,
    // // },
    // // {
    // //     id: 5,
    // //     title: "Customers",
    // //     path: "/admin/customers",
    // //     icon: Users,
    // // },
    // {
    //     id: 6,
    //     title: "Analytics",
    //     path: "/admin/analytics",
    //     icon: BarChart3,
    // },
    // {
    //     id: 7,
    //     title: "Reviews",
    //     path: "/admin/reviews",
    //     icon: Star,
    // },
];

/* -------------------------------------------------------------------------- */
/*                              Sidebar Footer                                */
/* -------------------------------------------------------------------------- */

export const SIDEBAR_FOOTER: SidebarFooterItem[] = [
    // {
    //     id: 1,
    //     title: "Settings",
    //     path: "/admin/settings",
    //     icon: Settings,
    // },
    {
        id: 2,
        title: "Logout",
        icon: LogOut,
    },
];

/* -------------------------------------------------------------------------- */
/*                              Helper Functions                              */
/* -------------------------------------------------------------------------- */

export const getSidebarItems = () => SIDEBAR_MENU;

export const getSidebarFooterItems = () => SIDEBAR_FOOTER;

export const getSidebarItemByPath = (
    path: string
) =>
    SIDEBAR_MENU.find(
        (item) => item.path === path
    );

export const getSidebarItemByTitle = (
    title: string
) =>
    SIDEBAR_MENU.find(
        (item) =>
            item.title.toLowerCase() ===
            title.toLowerCase()
    );

export const hasSidebarBadge = (
    path: string
) =>
    Boolean(
        SIDEBAR_MENU.find(
            (item) =>
                item.path === path &&
                item.badge !== undefined
        )
    );

/* -------------------------------------------------------------------------- */
/*                              Future API                                    */
/* -------------------------------------------------------------------------- */

export async function fetchSidebarMenu() {
    // Future API integration
    //
    // Example:
    // return axios.get("/admin/sidebar");
    //
    // Response:
    // {
    //     menu,
    //     footer
    // }

    return Promise.resolve({
        menu: SIDEBAR_MENU,
        footer: SIDEBAR_FOOTER,
    });
}

