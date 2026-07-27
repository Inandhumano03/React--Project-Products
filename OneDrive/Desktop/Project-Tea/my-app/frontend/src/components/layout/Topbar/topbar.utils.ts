import type{
    AdminProfile,
    NotificationItem,
} from "./topbar.types";

/* -------------------------------------------------------------------------- */
/*                              Search Placeholder                            */
/* -------------------------------------------------------------------------- */

export const SEARCH_PLACEHOLDER =
    "Search products, orders, customers...";

/* -------------------------------------------------------------------------- */
/*                              Admin Profile                                 */
/* -------------------------------------------------------------------------- */

export const ADMIN_PROFILE: AdminProfile = {
    name: "Admin User",
    email: "admin@example.com",
    role: "Administrator",
};

/* -------------------------------------------------------------------------- */
/*                              Notifications                                 */
/* -------------------------------------------------------------------------- */

export const NOTIFICATIONS: NotificationItem[] = [
    {
        id: 1,
        title: "New Order",
        description: "Order #1024 has been placed.",
        time: "2 min ago",
        read: false,
    },
    {
        id: 2,
        title: "New Review",
        description: "A customer left a 5★ review.",
        time: "20 min ago",
        read: false,
    },
    {
        id: 3,
        title: "Stock Alert",
        description: "Green Tea is running low.",
        time: "1 hour ago",
        read: true,
    },
];

/* -------------------------------------------------------------------------- */
/*                              Helper Functions                              */
/* -------------------------------------------------------------------------- */

export const getNotifications = () =>
    NOTIFICATIONS;

export const getUnreadNotifications = () =>
    NOTIFICATIONS.filter(
        (notification) => !notification.read
    );

export const getAdminProfile = () =>
    ADMIN_PROFILE;

/* -------------------------------------------------------------------------- */
/*                              Future API                                    */
/* -------------------------------------------------------------------------- */

export async function fetchTopbarData() {
    return Promise.resolve({
        profile: ADMIN_PROFILE,
        notifications: NOTIFICATIONS,
    });
}