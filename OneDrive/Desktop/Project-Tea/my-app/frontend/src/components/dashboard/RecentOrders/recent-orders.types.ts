import type { LucideIcon } from "lucide-react";

export type OrderStatus =
    | "Pending"
    | "Processing"
    | "Completed"
    | "Cancelled";

export type PaymentStatus =
    | "Paid"
    | "Pending"
    | "Refunded";

export interface Customer {
    id: number;
    name: string;
    email: string;
    avatar: string;
}

export interface RecentOrder {
    id: number;

    orderId: string;

    customer: Customer;

    total: number;

    items: number;

    status: OrderStatus;

    paymentStatus: PaymentStatus;

    date: string;
}

export interface StatusBadge {
    text: string;
    bg: string;
    color: string;
    icon?: LucideIcon;
}

export interface RecentOrdersProps {
    orders?: RecentOrder[];
}