import {
    Package,
    ShoppingBag,
    Warehouse,
    UserRound,
} from "lucide-react";

import type{ Activity } from "./recent-activity.types";

export const RECENT_ACTIVITIES: Activity[] = [
    {
        id: 1,
        title: "New Order",
        description: "John Doe placed Order #ORD-1042",
        type: "Order",
        time: "2 min ago",
        icon: ShoppingBag,
    },
    {
        id: 2,
        title: "Product Added",
        description: "Premium Green Tea added",
        type: "Product",
        time: "10 min ago",
        icon: Package,
    },
    {
        id: 3,
        title: "Inventory Updated",
        description: "Arabica Coffee restocked",
        type: "Inventory",
        time: "28 min ago",
        icon: Warehouse,
    },
    {
        id: 4,
        title: "New User",
        description: "Sarah Wilson registered",
        type: "User",
        time: "1 hour ago",
        icon: UserRound,
    },
];

export const TYPE_COLORS = {
    Order: "bg-blue-500/10 text-blue-400",

    Product: "bg-amber-500/10 text-amber-400",

    Inventory: "bg-emerald-500/10 text-emerald-400",

    User: "bg-purple-500/10 text-purple-400",
};