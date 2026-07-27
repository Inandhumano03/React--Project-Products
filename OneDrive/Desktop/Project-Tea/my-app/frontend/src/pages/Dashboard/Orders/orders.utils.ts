import type{
    Order,
    OrderStatus,
    PaymentStatus,
} from "./orders.types";

/* -------------------------------------------------------------------------- */
/*                               Mock Orders                                  */
/* -------------------------------------------------------------------------- */

export const ORDERS: Order[] = [
    {
        id: 1,
        orderId: "ORD-1001",
        customer: {
            id: 1,
            name: "John Doe",
            email: "john@example.com",
            avatar: "https://i.pravatar.cc/150?img=1",
        },
        items: 3,
        total: 650,
        status: "Completed",
        paymentStatus: "Paid",
        orderDate: "2026-07-20",
        deliveryAddress: "Coimbatore",
    },
    {
        id: 2,
        orderId: "ORD-1002",
        customer: {
            id: 2,
            name: "Sarah Wilson",
            email: "sarah@example.com",
            avatar: "https://i.pravatar.cc/150?img=5",
        },
        items: 2,
        total: 420,
        status: "Pending",
        paymentStatus: "Pending",
        orderDate: "2026-07-21",
        deliveryAddress: "Chennai",
    },
    {
        id: 3,
        orderId: "ORD-1003",
        customer: {
            id: 3,
            name: "David Miller",
            email: "david@example.com",
            avatar: "https://i.pravatar.cc/150?img=8",
        },
        items: 5,
        total: 980,
        status: "Processing",
        paymentStatus: "Paid",
        orderDate: "2026-07-22",
        deliveryAddress: "Bangalore",
    },
];

/* -------------------------------------------------------------------------- */
/*                             Status Styles                                  */
/* -------------------------------------------------------------------------- */

export const ORDER_STATUS_STYLES: Record<
    OrderStatus,
    {
        bg: string;
        text: string;
    }
> = {
    Pending: {
        bg: "bg-yellow-500/10",
        text: "text-yellow-400",
    },

    Processing: {
        bg: "bg-blue-500/10",
        text: "text-blue-400",
    },

    Completed: {
        bg: "bg-emerald-500/10",
        text: "text-emerald-400",
    },

    Cancelled: {
        bg: "bg-red-500/10",
        text: "text-red-400",
    },
};

export const PAYMENT_STATUS_STYLES: Record<
    PaymentStatus,
    {
        bg: string;
        text: string;
    }
> = {
    Pending: {
        bg: "bg-yellow-500/10",
        text: "text-yellow-400",
    },

    Paid: {
        bg: "bg-emerald-500/10",
        text: "text-emerald-400",
    },

    Refunded: {
        bg: "bg-red-500/10",
        text: "text-red-400",
    },
};

/* -------------------------------------------------------------------------- */
/*                            Helper Functions                                */
/* -------------------------------------------------------------------------- */

export const formatCurrency = (
    amount: number
): string => `₹${amount.toFixed(2)}`;

export const ORDER_STATUSES: OrderStatus[] = [
    "Pending",
    "Processing",
    "Completed",
    "Cancelled",
];

export const PAYMENT_STATUSES: PaymentStatus[] = [
    "Pending",
    "Paid",
    "Refunded",
];