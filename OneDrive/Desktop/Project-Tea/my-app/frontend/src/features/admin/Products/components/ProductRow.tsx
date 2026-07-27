import {
    Eye,
    Pencil,
    Trash2,
    Image as ImageIcon,
} from "lucide-react";

import type { Product } from "../product.types";

import {
    formatDate,
    formatDiscount,
    formatPrice,
    getProductImage,
} from "../product.utils";

interface ProductRowProps {
    product: Product;
    onView?: (product: Product) => void;
    onEdit?: (product: Product) => void;
    onDelete?: (product: Product) => void;
}

const ProductRow = ({
    product,
    onView,
    onEdit,
    onDelete,
}: ProductRowProps) => {

    return (
        <tr className="border-t border-white/5 transition hover:bg-white/5">

            {/* Image */}

            <td className="px-6 py-4">
                {product.image ? (
                    <img
                        src={getProductImage(product.image)}
                        alt={product.productName}
                        className="h-14 w-14 rounded-xl object-cover"
                    />
                ) : (
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white/5">
                        <ImageIcon
                            size={22}
                            className="text-gray-500"
                        />
                    </div>
                )}
            </td>

            {/* Product */}

            <td className="px-6 py-4">

                <div className="font-medium text-white">
                    {product.productName}
                </div>

                <div className="mt-1 line-clamp-1 text-sm text-gray-400">
                    {product.description}
                </div>

            </td>

            {/* Category */}

            <td className="px-6 py-4">
                <span className="rounded-full bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-400">
                    {product.category}
                </span>
            </td>

            {/* Price */}

            <td className="px-6 py-4 font-medium text-white">
                {formatPrice(product.price)}
            </td>

            {/* Discount */}

            <td className="px-6 py-4 text-green-400">
                {formatDiscount(product.discount ?? 0)}
            </td>

            {/* Created By */}

            <td className="px-6 py-4 text-gray-300">
                {product.createdBy !== undefined
                    ? `#${product.createdBy}`
                    : "-"}
            </td>

            {/* Created At */}

            <td className="px-6 py-4 text-gray-400">
                {product.createdAt
                    ? formatDate(product.createdAt)
                    : "-"}
            </td>

            {/* Actions */}

            <td className="px-6 py-4">

                <div className="flex items-center justify-center gap-2">

                    <button
                        type="button"
                        aria-label="View Product"
                        title="View Product"
                        onClick={() => onView?.(product)}
                        className="
                            rounded-lg
                            p-2
                            transition
                            hover:bg-blue-500/10
                        "
                    >
                        <Eye
                            size={18}
                            className="text-blue-400"
                        />
                    </button>

                    <button
                        type="button"
                        aria-label="Edit Product"
                        title="Edit Product"
                        onClick={() => onEdit?.(product)}
                        className="
                            rounded-lg
                            p-2
                            transition
                            hover:bg-amber-500/10
                        "
                    >
                        <Pencil
                            size={18}
                            className="text-amber-400"
                        />
                    </button>

                    <button
                        type="button"
                        aria-label="Delete Product"
                        title="Delete Product"
                        onClick={() => onDelete?.(product)}
                        className="
                            rounded-lg
                            p-2
                            transition
                            hover:bg-red-500/10
                        "
                    >
                        <Trash2
                            size={18}
                            className="text-red-400"
                        />
                    </button>

                </div>

            </td>

        </tr>
    );
};

export default ProductRow;