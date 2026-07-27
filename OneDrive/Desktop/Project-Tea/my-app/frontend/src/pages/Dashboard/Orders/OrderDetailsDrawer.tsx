import { X } from "lucide-react";

import type{
    OrderDetailsDrawerProps,
} from "./orders.types";

import {
    ORDER_STATUS_STYLES,
    PAYMENT_STATUS_STYLES,
    formatCurrency,
} from "./orders.utils";

const OrderDetailsDrawer = ({
    open,
    order,
    onClose,
}: OrderDetailsDrawerProps) => {

    if (!open || !order) return null;

    const orderStatus =
        ORDER_STATUS_STYLES[order.status];

    const paymentStatus =
        PAYMENT_STATUS_STYLES[
            order.paymentStatus
        ];

    return (

        <div
            className="
                fixed
                inset-0
                z-50
                bg-black/60
            "
        >

            <div
                className="
                    absolute
                    right-0
                    top-0
                    h-full
                    w-full
                    max-w-md
                    overflow-y-auto
                    border-l
                    border-[#2B2622]
                    bg-[#171412]
                "
            >

                {/* Header */}

                <div
                    className="
                        flex
                        items-center
                        justify-between
                        border-b
                        border-[#2B2622]
                        p-6
                    "
                >

                    <h2
                        className="
                            text-xl
                            font-semibold
                            text-white
                        "
                    >
                        Order Details
                    </h2>

                    <button onClick={onClose}>
                        <X className="text-gray-400" />
                    </button>

                </div>

                {/* Customer */}

                <div className="p-6">

                    <div className="flex items-center gap-4">

                        <img
                            src={order.customer.avatar}
                            alt={order.customer.name}
                            className="
                                h-16
                                w-16
                                rounded-full
                                object-cover
                            "
                        />

                        <div>

                            <h3 className="text-lg font-semibold text-white">
                                {order.customer.name}
                            </h3>

                            <p className="text-gray-400">
                                {order.customer.email}
                            </p>

                        </div>

                    </div>

                </div>

                {/* Order Information */}

                <div className="space-y-6 px-6 pb-6">

                    <div className="grid grid-cols-2 gap-5">

                        <div>

                            <p className="text-sm text-gray-500">
                                Order ID
                            </p>

                            <p className="mt-1 text-white">
                                {order.orderId}
                            </p>

                        </div>

                        <div>

                            <p className="text-sm text-gray-500">
                                Order Date
                            </p>

                            <p className="mt-1 text-white">
                                {order.orderDate}
                            </p>

                        </div>

                        <div>

                            <p className="text-sm text-gray-500">
                                Items
                            </p>

                            <p className="mt-1 text-white">
                                {order.items}
                            </p>

                        </div>

                        <div>

                            <p className="text-sm text-gray-500">
                                Total
                            </p>

                            <p className="mt-1 text-white">
                                {formatCurrency(order.total)}
                            </p>

                        </div>

                    </div>

                    {/* Status */}

                    <div className="grid grid-cols-2 gap-5">

                        <div>

                            <p className="mb-2 text-sm text-gray-500">
                                Order Status
                            </p>

                            <span
                                className={`
                                    rounded-full
                                    px-3
                                    py-1
                                    text-xs
                                    font-medium
                                    ${orderStatus.bg}
                                    ${orderStatus.text}
                                `}
                            >
                                {order.status}
                            </span>

                        </div>

                        <div>

                            <p className="mb-2 text-sm text-gray-500">
                                Payment
                            </p>

                            <span
                                className={`
                                    rounded-full
                                    px-3
                                    py-1
                                    text-xs
                                    font-medium
                                    ${paymentStatus.bg}
                                    ${paymentStatus.text}
                                `}
                            >
                                {order.paymentStatus}
                            </span>

                        </div>

                    </div>

                    {/* Delivery */}

                    <div>

                        <p className="text-sm text-gray-500">
                            Delivery Address
                        </p>

                        <p className="mt-2 text-white">
                            {order.deliveryAddress}
                        </p>

                    </div>

                </div>

            </div>

        </div>

    );

};

export default OrderDetailsDrawer;