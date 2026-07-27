import { motion } from "framer-motion";
import {
    Eye,
    Pencil,
    Trash2,
} from "lucide-react";

import type{ ProductRowProps } from "./products.types";
import { STATUS_STYLES } from "./products.utils";

const ProductRow = ({
    product,
    onView,
    onEdit,
    onDelete,
}: ProductRowProps) => {

    const statusStyle =
        STATUS_STYLES[product.status];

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

                <div className="flex items-center gap-4">

                    <img
                        src={product.image}
                        alt={product.productName}
                        className="
                            h-14
                            w-14
                            rounded-xl
                            object-cover
                            border
                            border-[#2B2622]
                        "
                    />

                    <div>

                        <h3 className="font-medium text-white">
                            {product.productName}
                        </h3>

                        <p
                            className="
                                mt-1
                                max-w-xs
                                truncate
                                text-sm
                                text-gray-400
                            "
                        >
                            {product.description}
                        </p>

                    </div>

                </div>

            </td>

            {/* Category */}

            <td className="px-6 py-4">

                <span
                    className="
                        rounded-full
                        bg-amber-500/10
                        px-3
                        py-1
                        text-xs
                        font-medium
                        text-amber-400
                    "
                >
                    {product.category}
                </span>

            </td>

            {/* Price */}

            <td className="px-6 py-4 font-medium text-white">
                ₹{product.price.toFixed(2)}
            </td>

            {/* Stock */}

            <td className="px-6 py-4">
                {product.stock}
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
                        ${statusStyle.bg}
                        ${statusStyle.text}
                    `}
                >
                    {product.status}
                </span>

            </td>

            {/* Actions */}

            <td className="px-6 py-4">

                <div className="flex items-center justify-center gap-2">

                    <button
                        onClick={() => onView(product)}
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
                        onClick={() => onEdit(product)}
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

                    <button
                        onClick={() => onDelete(product)}
                        className="
                            rounded-lg
                            p-2
                            text-red-400
                            transition-colors
                            hover:bg-red-500/10
                        "
                    >
                        <Trash2 size={18} />
                    </button>

                </div>

            </td>

        </motion.tr>
    );
};

export default ProductRow;