import {
    CheckCircle2,
    Clock3,
    LoaderCircle,
    XCircle,
    RotateCcw,
} from "lucide-react";

import type{
    PaymentStatus,
    RecentOrder,
    StatusBadge,
    OrderStatus,
} from "./recent-orders.types";

export const ORDER_STATUS: Record<
    OrderStatus,
    StatusBadge
> = {
    Pending: {
        text: "Pending",
        bg: "bg-yellow-500/10",
        color: "text-yellow-400",
        icon: Clock3,
    },

    Processing: {
        text: "Processing",
        bg: "bg-blue-500/10",
        color: "text-blue-400",
        icon: LoaderCircle,
    },

    Completed: {
        text: "Completed",
        bg: "bg-emerald-500/10",
        color: "text-emerald-400",
        icon: CheckCircle2,
    },

    Cancelled: {
        text: "Cancelled",
        bg: "bg-red-500/10",
        color: "text-red-400",
        icon: XCircle,
    },
};

export const PAYMENT_STATUS: Record<
    PaymentStatus,
    StatusBadge
> = {
    Paid: {
        text: "Paid",
        bg: "bg-emerald-500/10",
        color: "text-emerald-400",
        icon: CheckCircle2,
    },

    Pending: {
        text: "Pending",
        bg: "bg-yellow-500/10",
        color: "text-yellow-400",
        icon: Clock3,
    },

    Refunded: {
        text: "Refunded",
        bg: "bg-orange-500/10",
        color: "text-orange-400",
        icon: RotateCcw,
    },
};

export const RECENT_ORDERS: RecentOrder[] = [
    {
        id: 1,
        orderId: "#ORD-1001",
        customer: {
            id: 1,
            name: "John Doe",
            email: "john@example.com",
            avatar: "https://i.pravatar.cc/150?img=11",
        },
        total: 1249,
        items: 3,
        status: "Completed",
        paymentStatus: "Paid",
        date: "18 Jul 2026",
    },
    {
        id: 2,
        orderId: "#ORD-1002",
        customer: {
            id: 2,
            name: "Sarah Wilson",
            email: "sarah@example.com",
            avatar: "https://i.pravatar.cc/150?img=12",
        },
        total: 860,
        items: 2,
        status: "Pending",
        paymentStatus: "Pending",
        date: "18 Jul 2026",
    },
    {
        id: 3,
        orderId: "#ORD-1003",
        customer: {
            id: 3,
            name: "David Miller",
            email: "david@example.com",
            avatar: "https://i.pravatar.cc/150?img=13",
        },
        total: 2140,
        items: 6,
        status: "Processing",
        paymentStatus: "Paid",
        date: "17 Jul 2026",
    },
    {
        id: 4,
        orderId: "#ORD-1004",
        customer: {
            id: 4,
            name: "Emily Brown",
            email: "emily@example.com",
            avatar: "https://i.pravatar.cc/150?img=14",
        },
        total: 430,
        items: 1,
        status: "Cancelled",
        paymentStatus: "Refunded",
        date: "17 Jul 2026",
    },
    {
        id: 5,
        orderId: "#ORD-1005",
        customer: {
            id: 5,
            name: "Alex Johnson",
            email: "alex@example.com",
            avatar: "https://i.pravatar.cc/150?img=15",
        },
        total: 980,
        items: 4,
        status: "Completed",
        paymentStatus: "Paid",
        date: "16 Jul 2026",
    },
];