import { motion } from "framer-motion";
import {
    Eye,
    Pencil,
} from "lucide-react";

import type{ OrderRowProps } from "./orders.types";
import {
    ORDER_STATUS_STYLES,
    PAYMENT_STATUS_STYLES,
    formatCurrency,
} from "./orders.utils";

const OrderRow = ({
    order,
    onView,
    onUpdateStatus,
}: OrderRowProps) => {

    const orderStatus =
        ORDER_STATUS_STYLES[order.status];

    const paymentStatus =
        PAYMENT_STATUS_STYLES[
            order.paymentStatus
        ];

    return (

        <motion.tr
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            whileHover={{
                backgroundColor:
                    "rgba(255,255,255,0.02)",
            }}
            className="border-b border-[#2B2622]"
        >

            {/* Customer */}

            <td className="px-6 py-4">

                <div className="flex items-center gap-4">

                    <img
                        src={order.customer.avatar}
                        alt={order.customer.name}
                        className="
                            h-12
                            w-12
                            rounded-full
                            object-cover
                        "
                    />

                    <div>

                        <h3 className="font-medium text-white">
                            {order.customer.name}
                        </h3>

                        <p className="text-sm text-gray-400">
                            {order.customer.email}
                        </p>

                    </div>

                </div>

            </td>

            {/* Order ID */}

            <td className="px-6 py-4 text-white">
                {order.orderId}
            </td>

            {/* Items */}

            <td className="px-6 py-4 text-white">
                {order.items}
            </td>

            {/* Total */}

            <td className="px-6 py-4 font-medium text-white">
                {formatCurrency(order.total)}
            </td>

            {/* Order Status */}

            <td className="px-6 py-4">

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

            </td>

            {/* Payment */}

            <td className="px-6 py-4">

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

            </td>

            {/* Date */}

            <td className="px-6 py-4 text-gray-300">
                {order.orderDate}
            </td>

            {/* Actions */}

            <td className="px-6 py-4">

                <div className="flex justify-center gap-2">

                    <button
                        onClick={() =>
                            onView(order)
                        }
                        className="
                            rounded-lg
                            p-2
                            text-blue-400
                            hover:bg-blue-500/10
                        "
                    >
                        <Eye size={18} />
                    </button>

                    <button
                        onClick={() =>
                            onUpdateStatus(order)
                        }
                        className="
                            rounded-lg
                            p-2
                            text-amber-400
                            hover:bg-amber-500/10
                        "
                    >
                        <Pencil size={18} />
                    </button>

                </div>

            </td>

        </motion.tr>

    );

};

export default OrderRow;