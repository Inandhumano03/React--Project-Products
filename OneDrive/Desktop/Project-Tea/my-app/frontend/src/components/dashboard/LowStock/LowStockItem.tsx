import { AlertTriangle } from "lucide-react";

import type{
    LowStockProduct,
} from "./low-stock.types";

import {
    STATUS_STYLES,
} from "./low-stock.utils";

interface Props {
    product: LowStockProduct;
}

const LowStockItem = ({
    product,
}: Props) => {

    const percentage =
        (product.stock / product.maxStock) * 100;

    const style =
        STATUS_STYLES[product.status];

    return (
        <div
            className="
                rounded-xl
                border
                border-[#2B2622]
                bg-[#1B1715]
                p-4
            "
        >
            <div className="flex items-start justify-between">

                <div>

                    <h3 className="font-semibold text-white">
                        {product.name}
                    </h3>

                    <p className="mt-1 text-sm text-gray-400">
                        {product.category}
                    </p>

                </div>

                <span
                    className={`
                        inline-flex
                        items-center
                        gap-1
                        rounded-full
                        px-3
                        py-1
                        text-xs
                        font-medium
                        ${style.bg}
                        ${style.text}
                    `}
                >
                    <AlertTriangle size={12} />

                    {product.status}
                </span>

            </div>

            <div className="mt-5">

                <div className="flex justify-between text-sm">

                    <span className="text-gray-400">
                        Stock
                    </span>

                    <span className="font-medium text-white">
                        {product.stock} / {product.maxStock}
                    </span>

                </div>

                <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#2B2622]">

                    <div
                        style={{
                            width: `${percentage}%`,
                        }}
                        className={`
                            h-full
                            rounded-full
                            ${
                                product.status ===
                                "Critical"
                                    ? "bg-red-500"
                                    : "bg-yellow-500"
                            }
                        `}
                    />

                </div>

            </div>

            <button
                className="
                    mt-5
                    w-full
                    rounded-lg
                    bg-amber-500
                    px-4
                    py-2
                    font-medium
                    text-black
                    transition-all
                    hover:bg-amber-400
                "
            >
                Restock
            </button>

        </div>
    );
};

export default LowStockItem;