import {
    
    Box,
    Package,
    ShoppingCart,
    Shield,
    Users,
    Warehouse,
    DollarSign,
} from "lucide-react";

import type{ DashboardStat } from "./dashboard.types";

/* -------------------------------------------------------------------------- */
/*                               Dashboard Stats                              */
/* -------------------------------------------------------------------------- */
export const DASHBOARD_TITLE = "Dashboard";

export const DASHBOARD_SUBTITLE =
    "Monitor your business performance and manage your operations from one place.";

export const DASHBOARD_STATS: DashboardStat[] = [
    {
        title: "Total Revenue",
        value: "$24,560",
        icon: DollarSign,
        color: "text-green-500",
        change: "+12.4%",
        trend: "up",
    },
    {
        title: "Orders",
        value: 1268,
        icon: ShoppingCart,
        color: "text-blue-500",
        change: "+8.1%",
        trend: "up",
    },
    {
        title: "Products",
        value: 342,
        icon: Package,
        color: "text-amber-500",
        change: "+14",
        trend: "up",
    },
    {
        title: "Inventory",
        value: 892,
        icon: Warehouse,
        color: "text-purple-500",
        change: "-4",
        trend: "down",
    },
];

/* -------------------------------------------------------------------------- */
/*                             Recent Activities                              */
/* -------------------------------------------------------------------------- */

export const RECENT_ACTIVITIES = [
    {
        id: 1,
        title: "New order received",
        description: "Order #1023 placed successfully.",
        time: "5 mins ago",
    },
    {
        id: 2,
        title: "Inventory updated",
        description: "Arabica Coffee stock increased.",
        time: "18 mins ago",
    },
    {
        id: 3,
        title: "New product added",
        description: "Chocolate Croissant published.",
        time: "1 hour ago",
    },
    {
        id: 4,
        title: "Role updated",
        description: "Manager permissions modified.",
        time: "3 hours ago",
    },
];

/* -------------------------------------------------------------------------- */
/*                              Quick Actions                                 */
/* -------------------------------------------------------------------------- */

export const QUICK_ACTIONS = [
    {
    title: "Add Product",
    icon: Package,
    path: "add-product",
},
    {
        title: "Create Order",
        icon: ShoppingCart,
        path: "/dashboard/orders",
    },
    // {
    //     title: "Manage Users",
    //     icon: Users,
    //     path: "/dashboard/users",
    // },
    // {
    //     title: "Manage Roles",
    //     icon: Shield,
    //     path: "/dashboard/roles",
    // },
];

/* -------------------------------------------------------------------------- */
/*                             Revenue Chart Data                             */
/* -------------------------------------------------------------------------- */

export const REVENUE_DATA = [
    { month: "Jan", revenue: 12000 },
    { month: "Feb", revenue: 15800 },
    { month: "Mar", revenue: 13900 },
    { month: "Apr", revenue: 18200 },
    { month: "May", revenue: 19600 },
    { month: "Jun", revenue: 24560 },
];

/* -------------------------------------------------------------------------- */
/*                              Recent Orders                                 */
/* -------------------------------------------------------------------------- */

export const RECENT_ORDERS = [
    {
        id: "#1021",
        customer: "John Carter",
        amount: "$124.00",
        status: "Completed",
    },
    {
        id: "#1022",
        customer: "Emma Watson",
        amount: "$92.00",
        status: "Pending",
    },
    {
        id: "#1023",
        customer: "David Smith",
        amount: "$186.00",
        status: "Completed",
    },
    {
        id: "#1024",
        customer: "Sophia Lee",
        amount: "$74.00",
        status: "Cancelled",
    },
];

/* -------------------------------------------------------------------------- */
/*                              Low Stock Items                               */
/* -------------------------------------------------------------------------- */

export const LOW_STOCK_ITEMS = [
    {
        id: 1,
        name: "Arabica Coffee Beans",
        quantity: 8,
    },
    {
        id: 2,
        name: "Matcha Powder",
        quantity: 5,
    },
    {
        id: 3,
        name: "Vanilla Syrup",
        quantity: 9,
    },
];

/* -------------------------------------------------------------------------- */
/*                           Dashboard Helper APIs                            */
/* -------------------------------------------------------------------------- */

export const getTotalRevenue = () =>
    REVENUE_DATA.reduce(
        (total, item) => total + item.revenue,
        0
    );

export const getPendingOrders = () =>
    RECENT_ORDERS.filter(
        (order) => order.status === "Pending"
    ).length;

export const getCompletedOrders = () =>
    RECENT_ORDERS.filter(
        (order) => order.status === "Completed"
    ).length;

export const getLowStockCount = () =>
    LOW_STOCK_ITEMS.length;