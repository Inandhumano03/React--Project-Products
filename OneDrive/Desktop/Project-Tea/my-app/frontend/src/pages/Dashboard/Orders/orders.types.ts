import type{ ReactNode } from "react";

/* -------------------------------------------------------------------------- */
/*                                   Enums                                    */
/* -------------------------------------------------------------------------- */

export type OrderStatus =
    | "Pending"
    | "Processing"
    | "Completed"
    | "Cancelled";

export type PaymentStatus =
    | "Pending"
    | "Paid"
    | "Refunded";

/* -------------------------------------------------------------------------- */
/*                                  Customer                                  */
/* -------------------------------------------------------------------------- */

export interface Customer {
    id: number;

    name: string;

    email: string;

    avatar: string;
}

/* -------------------------------------------------------------------------- */
/*                                    Order                                   */
/* -------------------------------------------------------------------------- */

export interface Order {
    id: number;

    orderId: string;

    customer: Customer;

    items: number;

    total: number;

    status: OrderStatus;

    paymentStatus: PaymentStatus;

    orderDate: string;

    deliveryAddress: string;
}

/* -------------------------------------------------------------------------- */
/*                                   Filters                                  */
/* -------------------------------------------------------------------------- */

export interface OrderFilters {
    search: string;

    status: OrderStatus | "All";

    paymentStatus: PaymentStatus | "All";
}

/* -------------------------------------------------------------------------- */
/*                                   Sorting                                  */
/* -------------------------------------------------------------------------- */

export type OrderSortBy =
    | "latest"
    | "amount";

/* -------------------------------------------------------------------------- */
/*                              Table Components                              */
/* -------------------------------------------------------------------------- */

export interface OrderTableProps {
    orders: Order[];

    loading?: boolean;

    onView: (order: Order) => void;

    onUpdateStatus: (order: Order) => void;
}

export interface OrderRowProps {
    order: Order;

    onView: (order: Order) => void;

    onUpdateStatus: (order: Order) => void;
}

/* -------------------------------------------------------------------------- */
/*                            Details Drawer                                  */
/* -------------------------------------------------------------------------- */

export interface OrderDetailsDrawerProps {
    open: boolean;

    order?: Order | null;

    onClose: () => void;
}

/* -------------------------------------------------------------------------- */
/*                            Status Modal                                    */
/* -------------------------------------------------------------------------- */

export interface UpdateOrderStatusModalProps {
    open: boolean;

    order?: Order | null;

    onClose: () => void;

    onSubmit: (status: OrderStatus) => void;
}

/* -------------------------------------------------------------------------- */
/*                             Toolbar Component                              */
/* -------------------------------------------------------------------------- */

export interface OrderToolbarProps {
    filters: OrderFilters;

    sortBy: OrderSortBy;

    onSearchChange: (value: string) => void;

    onStatusChange: (
        status: OrderStatus | "All"
    ) => void;

    onPaymentStatusChange: (
        status: PaymentStatus | "All"
    ) => void;

    onSortChange: (
        sort: OrderSortBy
    ) => void;
}

/* -------------------------------------------------------------------------- */
/*                                  Actions                                   */
/* -------------------------------------------------------------------------- */

export interface OrderAction {
    label: string;

    icon?: ReactNode;

    onClick: () => void;
}