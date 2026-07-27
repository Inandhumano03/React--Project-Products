import { X } from "lucide-react";

import type{
    ProductDetailsDrawerProps,
} from "./products.types";

import {
    formatPrice,
} from "./products.utils";

const ProductDetailsDrawer = ({
    open,
    product,
    onClose,
}: ProductDetailsDrawerProps) => {

    if (!open || !product) return null;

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
                        Product Details
                    </h2>

                    <button
                        onClick={onClose}
                    >
                        <X
                            className="text-gray-400"
                        />
                    </button>

                </div>

                {/* Image */}

                <img
                    src={product.image}
                    alt={product.productName}
                    className="
                        h-64
                        w-full
                        object-cover
                    "
                />

                {/* Content */}

                <div
                    className="
                        space-y-6
                        p-6
                    "
                >

                    <div>

                        <p className="text-sm text-gray-500">
                            Product Name
                        </p>

                        <h3
                            className="
                                mt-1
                                text-xl
                                font-semibold
                                text-white
                            "
                        >
                            {product.productName}
                        </h3>

                    </div>

                    <div>

                        <p className="text-sm text-gray-500">
                            Description
                        </p>

                        <p
                            className="
                                mt-1
                                text-gray-300
                            "
                        >
                            {product.description}
                        </p>

                    </div>

                    <div
                        className="
                            grid
                            grid-cols-2
                            gap-5
                        "
                    >

                        <div>

                            <p className="text-sm text-gray-500">
                                Category
                            </p>

                            <p
                                className="
                                    mt-1
                                    text-white
                                "
                            >
                                {product.category}
                            </p>

                        </div>

                        <div>

                            <p className="text-sm text-gray-500">
                                Status
                            </p>

                            <p
                                className="
                                    mt-1
                                    text-white
                                "
                            >
                                {product.status}
                            </p>

                        </div>

                        <div>

                            <p className="text-sm text-gray-500">
                                Price
                            </p>

                            <p
                                className="
                                    mt-1
                                    text-white
                                "
                            >
                                {formatPrice(product.price)}
                            </p>

                        </div>

                        <div>

                            <p className="text-sm text-gray-500">
                                Stock
                            </p>

                            <p
                                className="
                                    mt-1
                                    text-white
                                "
                            >
                                {product.stock}
                            </p>

                        </div>

                    </div>

                    <div
                        className="
                            grid
                            grid-cols-2
                            gap-5
                        "
                    >

                        <div>

                            <p className="text-sm text-gray-500">
                                Created At
                            </p>

                            <p
                                className="
                                    mt-1
                                    text-white
                                "
                            >
                                {product.createdAt ?? "-"}
                            </p>

                        </div>

                        <div>

                            <p className="text-sm text-gray-500">
                                Updated At
                            </p>

                            <p
                                className="
                                    mt-1
                                    text-white
                                "
                            >
                                {product.updatedAt ?? "-"}
                            </p>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

};

export default ProductDetailsDrawer;