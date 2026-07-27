import { motion } from "framer-motion";
import {
    Eye,
    Pencil,
    Trash2,
    MoreVertical,
} from "lucide-react";

import {
    ORDER_STATUS,
    PAYMENT_STATUS,
} from "./recent-orders.utils";

import type{
    RecentOrder,
} from "./recent-orders.types";

interface OrderRowProps {
    order: RecentOrder;

    onView?: (order: RecentOrder) => void;

    onEdit?: (order: RecentOrder) => void;

    onDelete?: (order: RecentOrder) => void;
}

const OrderRow = ({
    order,
    onView,
    onEdit,
    onDelete,
}: OrderRowProps) => {
    const orderStatus =
        ORDER_STATUS[order.status];

    const paymentStatus =
        PAYMENT_STATUS[order.paymentStatus];

    const OrderIcon = orderStatus.icon;

    const PaymentIcon = paymentStatus.icon;

    return (
        <motion.tr
            layout
            whileHover={{
                backgroundColor: "rgba(255,255,255,0.02)",
            }}
            transition={{
                duration: 0.2,
            }}
            className="
                border-b
                border-[#2B2622]
                last:border-none
            "
        >
            {/* Order */}

            <td className="px-6 py-5">

                <p className="font-semibold text-white">
                    {order.orderId}
                </p>

            </td>

            {/* Customer */}

            <td className="px-6 py-5">

                <div className="flex items-center gap-4">

                    <img
                        src={order.customer.avatar}
                        alt={order.customer.name}
                        className="
                            h-11
                            w-11
                            rounded-full
                            object-cover
                            ring-2
                            ring-[#2B2622]
                        "
                    />

                    <div>

                        <p className="font-medium text-white">

                            {order.customer.name}

                        </p>

                        <p className="text-sm text-gray-400">

                            {order.customer.email}

                        </p>

                    </div>

                </div>

            </td>

            {/* Items */}

            <td className="px-6 py-5">

                <span className="text-gray-300">

                    {order.items}

                </span>

            </td>

            {/* Total */}

            <td className="px-6 py-5">

                <span className="font-semibold text-white">

                    ₹{order.total.toLocaleString()}

                </span>

            </td>

            {/* Order Status */}

            <td className="px-6 py-5">

                <div
                    className={`
                        inline-flex
                        items-center
                        gap-2
                        rounded-full
                        px-3
                        py-1
                        text-xs
                        font-medium
                        ${orderStatus.bg}
                        ${orderStatus.color}
                    `}
                >

                    {OrderIcon && (
                        <OrderIcon size={14} />
                    )}

                    {orderStatus.text}

                </div>

            </td>

            {/* Payment */}

            <td className="px-6 py-5">

                <div
                    className={`
                        inline-flex
                        items-center
                        gap-2
                        rounded-full
                        px-3
                        py-1
                        text-xs
                        font-medium
                        ${paymentStatus.bg}
                        ${paymentStatus.color}
                    `}
                >

                    {PaymentIcon && (
                        <PaymentIcon size={14} />
                    )}

                    {paymentStatus.text}

                </div>

            </td>

            {/* Date */}

            <td className="px-6 py-5">

                <span className="text-gray-400">

                    {order.date}

                </span>

            </td>

            {/* Actions */}

            <td className="px-6 py-5">

                <div className="flex items-center gap-2">

                    <button
                        onClick={() => onView?.(order)}
                        className="
                            rounded-lg
                            p-2
                            text-gray-400
                            transition-all
                            hover:bg-[#2B2622]
                            hover:text-amber-400
                        "
                        title="View"
                    >
                        <Eye size={18} />
                    </button>

                    <button
                        onClick={() => onEdit?.(order)}
                        className="
                            rounded-lg
                            p-2
                            text-gray-400
                            transition-all
                            hover:bg-[#2B2622]
                            hover:text-blue-400
                        "
                        title="Edit"
                    >
                        <Pencil size={18} />
                    </button>

                    <button
                        onClick={() => onDelete?.(order)}
                        className="
                            rounded-lg
                            p-2
                            text-gray-400
                            transition-all
                            hover:bg-[#2B2622]
                            hover:text-red-400
                        "
                        title="Delete"
                    >
                        <Trash2 size={18} />
                    </button>

                    <button
                        className="
                            rounded-lg
                            p-2
                            text-gray-400
                            transition-all
                            hover:bg-[#2B2622]
                            hover:text-white
                        "
                        title="More"
                    >
                        <MoreVertical size={18} />
                    </button>

                </div>

            </td>

        </motion.tr>
    );
};

export default OrderRow;