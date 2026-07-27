import { motion } from "framer-motion";
import {
    Eye,
    Pencil,
} from "lucide-react";

import type{ InventoryRowProps } from "./inventory.types";

import {
    STOCK_STATUS_STYLES,
    formatCurrency,
} from "./inventory.utils";

const InventoryRow = ({
    item,
    onView,
    onAdjustStock,
}: InventoryRowProps) => {

    const status =
        STOCK_STATUS_STYLES[item.status];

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

            {/* Product */}

            <td className="px-6 py-4">

                <div>

                    <h3 className="font-medium text-white">
                        {item.productName}
                    </h3>

                    <p className="text-sm text-gray-400">
                        {item.category}
                    </p>

                </div>

            </td>

            {/* SKU */}

            <td className="px-6 py-4 text-gray-300">
                {item.sku}
            </td>

            {/* Stock */}

            <td className="px-6 py-4">

                <div>

                    <span className="font-semibold text-white">
                        {item.stock}
                    </span>

                    <p className="text-xs text-gray-500">
                        Min: {item.minStock}
                    </p>

                </div>

            </td>

            {/* Unit Price */}

            <td className="px-6 py-4 font-medium text-white">
                {formatCurrency(item.unitPrice)}
            </td>

            {/* Supplier */}

            <td className="px-6 py-4 text-gray-300">
                {item.supplier}
            </td>

            {/* Last Updated */}

            <td className="px-6 py-4 text-gray-300">
                {item.lastUpdated}
            </td>

            {/* Status */}

            <td className="px-6 py-4">

                <span
                    className={`
                        rounded-full
                        px-3
                        py-1
                        text-xs
                        font-medium
                        ${status.bg}
                        ${status.text}
                    `}
                >
                    {item.status}
                </span>

            </td>

            {/* Actions */}

            <td className="px-6 py-4">

                <div className="flex justify-center gap-2">

                    <button
                        onClick={() =>
                            onView(item)
                        }
                        className="
                            rounded-lg
                            p-2
                            text-blue-400
                            transition-colors
                            hover:bg-blue-500/10
                        "
                    >
                        <Eye size={18} />
                    </button>

                    <button
                        onClick={() =>
                            onAdjustStock(item)
                        }
                        className="
                            rounded-lg
                            p-2
                            text-amber-400
                            transition-colors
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

export default InventoryRow;