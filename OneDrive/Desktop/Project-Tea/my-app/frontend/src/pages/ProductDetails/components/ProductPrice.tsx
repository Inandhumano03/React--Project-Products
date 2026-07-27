import { motion } from "framer-motion";
import { BadgePercent } from "lucide-react";

import type {
    ProductPriceProps,
} from "../product-details.types";

import {
    calculateDiscountedPrice,
    calculateSavings,
    formatPrice,
} from "../product-details.utils";

const ProductPrice = ({
    price,
    discount = 0,
}: ProductPriceProps) => {
    const finalPrice =
        calculateDiscountedPrice(
            price,
            discount
        );

    const savings =
        calculateSavings(
            price,
            discount
        );

    return (
        <motion.div
            initial={{
                opacity: 0,
                y: 20,
            }}
            animate={{
                opacity: 1,
                y: 0,
            }}
            transition={{
                duration: 0.35,
                delay: 0.15,
            }}
            className="
                rounded-3xl
                border
                border-neutral-800
                bg-neutral-900
                p-6
            "
        >
            <div
                className="
                    flex
                    flex-wrap
                    items-end
                    gap-4
                "
            >
                {/* Current Price */}

                <span
                    className="
                        text-5xl
                        font-bold
                        tracking-tight
                        text-amber-400
                    "
                >
                    {formatPrice(
                        finalPrice
                    )}
                </span>

                {/* Original Price */}

                {discount > 0 && (
                    <span
                        className="
                            pb-1
                            text-xl
                            text-neutral-500
                            line-through
                        "
                    >
                        {formatPrice(
                            price
                        )}
                    </span>
                )}

                {/* Discount Badge */}

                {discount > 0 && (
                    <div
                        className="
                            inline-flex
                            items-center
                            gap-2
                            rounded-full
                            bg-green-500/15
                            px-4
                            py-2
                            text-sm
                            font-semibold
                            text-green-400
                        "
                    >
                        <BadgePercent
                            size={16}
                        />

                        {discount}% OFF
                    </div>
                )}
            </div>

            {/* Savings */}

            {discount > 0 && (
                <motion.div
                    initial={{
                        opacity: 0,
                    }}
                    animate={{
                        opacity: 1,
                    }}
                    transition={{
                        delay: 0.3,
                    }}
                    className="
                        mt-5
                        inline-flex
                        rounded-xl
                        bg-amber-500/10
                        px-4
                        py-3
                    "
                >
                    <span
                        className="
                            text-sm
                            font-medium
                            text-amber-300
                        "
                    >
                        You save{" "}
                        <strong>
                            {formatPrice(
                                savings
                            )}
                        </strong>
                    </span>
                </motion.div>
            )}
        </motion.div>
    );
};

export default ProductPrice;