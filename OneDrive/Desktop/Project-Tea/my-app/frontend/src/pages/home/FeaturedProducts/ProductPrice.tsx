import { motion } from "framer-motion";

import type{ ProductPriceProps } from "./featured-products.types";
import { calculateDiscountPercentage } from "./featured-products.utils";

const ProductPrice = ({
    price,
    salePrice,
}: ProductPriceProps) => {
    const discount = calculateDiscountPercentage(
        price,
        salePrice
    );

    const formatPrice = (value: number) =>
        new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0,
        }).format(value);

    return (
        <motion.div
            whileHover={{
                scale: 1.02,
            }}
            className="
                flex
                items-center
                gap-3
                flex-wrap
            "
        >
            {/* Sale Price */}

            {salePrice ? (
                <>
                    <span
                        className="
                            text-2xl
                            font-bold
                            text-amber-400
                        "
                    >
                        {formatPrice(salePrice)}
                    </span>

                    <span
                        className="
                            text-base
                            text-zinc-500
                            line-through
                        "
                    >
                        {formatPrice(price)}
                    </span>

                    <span
                        className="
                            rounded-full
                            bg-green-500/15
                            px-2.5
                            py-1
                            text-xs
                            font-semibold
                            text-green-400
                        "
                    >
                        {discount}% OFF
                    </span>
                </>
            ) : (
                <span
                    className="
                        text-2xl
                        font-bold
                        text-black
                    "
                >
                    {formatPrice(price)}
                </span>
            )}
        </motion.div>
    );
};

export default ProductPrice;