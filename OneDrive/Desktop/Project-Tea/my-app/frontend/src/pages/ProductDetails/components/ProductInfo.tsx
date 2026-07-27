import { motion } from "framer-motion";
import {
    Star,
    PackageCheck,
    Truck,
} from "lucide-react";

import type {
    ProductInfoProps,
} from "../product-details.types";

import {
    DEFAULT_RATING,
    getReviewCount,
    getRating,
} from "../product-details.utils";

const ProductInfo = ({
    product,
}: ProductInfoProps) => {

    const rating = getRating(
        product.rating ?? DEFAULT_RATING
    );

    const reviewCount =
        getReviewCount(product.reviews);

    const inStock =
        (product.stock ?? 1) > 0;

    return (
        <motion.div
            initial={{
                opacity: 0,
                x: 20,
            }}
            animate={{
                opacity: 1,
                x: 0,
            }}
            transition={{
                duration: 0.4,
            }}
            className="space-y-6"
        >
            {/* Category */}

            <span
                className="
                    inline-flex
                    items-center
                    rounded-full
                    bg-amber-500/15
                    px-4
                    py-2
                    text-sm
                    font-semibold
                    text-amber-400
                "
            >
                {product.category}
            </span>

            {/* Product Name */}

            <h1
                className="
                    text-4xl
                    font-bold
                    leading-tight
                    text-white
                    lg:text-5xl
                "
            >
                {product.productName}
            </h1>

            {/* Rating */}

            <div
                className="
                    flex
                    flex-wrap
                    items-center
                    gap-3
                "
            >
                <div
                    className="
                        flex
                        items-center
                        gap-1
                    "
                >
                    <Star
                        size={18}
                        className="
                            fill-yellow-400
                            text-yellow-400
                        "
                    />

                    <span
                        className="
                            font-semibold
                            text-white
                        "
                    >
                        {rating.toFixed(1)}
                    </span>
                </div>

                <span
                    className="
                        text-neutral-400
                    "
                >
                    ({reviewCount} Reviews)
                </span>
            </div>

            {/* Description */}

            <p
                className="
                    max-w-xl
                    text-lg
                    leading-8
                    text-neutral-400
                "
            >
                {product.description}
            </p>

            {/* Stock */}

            <div
                className="
                    flex
                    items-center
                    gap-3
                "
            >
                <PackageCheck
                    size={18}
                    className={
                        inStock
                            ? "text-green-500"
                            : "text-red-500"
                    }
                />

                <span
                    className={
                        inStock
                            ? "font-medium text-green-400"
                            : "font-medium text-red-400"
                    }
                >
                    {inStock
                        ? "In Stock"
                        : "Out of Stock"}
                </span>
            </div>

            {/* Delivery */}

            <div
                className="
                    flex
                    items-center
                    gap-3
                    rounded-2xl
                    border
                    border-neutral-800
                    bg-neutral-900
                    p-4
                "
            >
                <Truck
                    size={20}
                    className="text-amber-500"
                />

                <div>
                    <h4
                        className="
                            font-semibold
                            text-white
                        "
                    >
                        Fast Delivery
                    </h4>

                    <p
                        className="
                            text-sm
                            text-neutral-400
                        "
                    >
                        Delivered in 30–45 minutes
                    </p>
                </div>
            </div>
        </motion.div>
    );
};

export default ProductInfo;