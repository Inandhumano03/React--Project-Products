import {
    Plus,
    ShoppingBag,
    Package,
    Users,
    BarChart3,
    Shield,
} from "lucide-react";

import type{ QuickAction } from "./quick-actions.types";

export const QUICK_ACTIONS: QuickAction[] = [
    {
        id: 1,
        title: "Add Product",
        description: "Create a new product",
        icon: Plus,
    },
    {
        id: 2,
        title: "Orders",
        description: "View customer orders",
        icon: ShoppingBag,
    },
    {
        id: 3,
        title: "Inventory",
        description: "Manage stock",
        icon: Package,
    },
    {
        id: 4,
        title: "Users",
        description: "Manage users",
        icon: Users,
    },
    {
        id: 5,
        title: "Analytics",
        description: "Sales reports",
        icon: BarChart3,
    },
    {
        id: 6,
        title: "Roles",
        description: "Permissions",
        icon: Shield,
    },
];