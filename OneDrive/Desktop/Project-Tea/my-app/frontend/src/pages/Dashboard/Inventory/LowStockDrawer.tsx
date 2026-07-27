import { X } from "lucide-react";

import type{
    LowStockDrawerProps,
} from "./inventory.types";

import {
    STOCK_STATUS_STYLES,
    formatCurrency,
} from "./inventory.utils";

const LowStockDrawer = ({
    open,
    item,
    onClose,
}: LowStockDrawerProps) => {

    if (!open || !item) return null;

    const status =
        STOCK_STATUS_STYLES[item.status];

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
                        Inventory Details
                    </h2>

                    <button onClick={onClose}>
                        <X className="text-gray-400" />
                    </button>

                </div>

                {/* Content */}

                <div className="space-y-6 p-6">

                    {/* Product */}

                    <div>

                        <h3
                            className="
                                text-xl
                                font-semibold
                                text-white
                            "
                        >
                            {item.productName}
                        </h3>

                        <p className="text-gray-400">
                            {item.category}
                        </p>

                    </div>

                    {/* Product Details */}

                    <div className="grid grid-cols-2 gap-5">

                        <div>

                            <p className="text-sm text-gray-500">
                                SKU
                            </p>

                            <p className="mt-1 text-white">
                                {item.sku}
                            </p>

                        </div>

                        <div>

                            <p className="text-sm text-gray-500">
                                Supplier
                            </p>

                            <p className="mt-1 text-white">
                                {item.supplier}
                            </p>

                        </div>

                        <div>

                            <p className="text-sm text-gray-500">
                                Current Stock
                            </p>

                            <p className="mt-1 text-white">
                                {item.stock}
                            </p>

                        </div>

                        <div>

                            <p className="text-sm text-gray-500">
                                Minimum Stock
                            </p>

                            <p className="mt-1 text-white">
                                {item.minStock}
                            </p>

                        </div>

                        <div>

                            <p className="text-sm text-gray-500">
                                Unit Price
                            </p>

                            <p className="mt-1 text-white">
                                {formatCurrency(item.unitPrice)}
                            </p>

                        </div>

                        <div>

                            <p className="text-sm text-gray-500">
                                Last Updated
                            </p>

                            <p className="mt-1 text-white">
                                {item.lastUpdated}
                            </p>

                        </div>

                    </div>

                    {/* Status */}

                    <div>

                        <p className="mb-2 text-sm text-gray-500">
                            Stock Status
                        </p>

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

                    </div>

                    {/* Summary */}

                    <div
                        className="
                            rounded-xl
                            border
                            border-[#2B2622]
                            bg-[#1B1715]
                            p-4
                        "
                    >

                        <h4
                            className="
                                mb-3
                                font-medium
                                text-white
                            "
                        >
                            Inventory Summary
                        </h4>

                        <div className="space-y-2 text-sm">

                            <div className="flex justify-between">

                                <span className="text-gray-400">
                                    Available Quantity
                                </span>

                                <span className="text-white">
                                    {item.stock}
                                </span>

                            </div>

                            <div className="flex justify-between">

                                <span className="text-gray-400">
                                    Reorder Level
                                </span>

                                <span className="text-white">
                                    {item.minStock}
                                </span>

                            </div>

                            <div className="flex justify-between">

                                <span className="text-gray-400">
                                    Inventory Value
                                </span>

                                <span className="font-semibold text-amber-400">
                                    {formatCurrency(
                                        item.stock *
                                            item.unitPrice
                                    )}
                                </span>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

};

export default LowStockDrawer;