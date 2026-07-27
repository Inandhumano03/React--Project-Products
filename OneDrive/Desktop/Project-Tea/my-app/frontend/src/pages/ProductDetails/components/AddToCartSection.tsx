import { motion } from "framer-motion";
import {
    ShoppingCart,
    Zap,
    Heart,
} from "lucide-react";

import type {
    AddToCartSectionProps,
} from "../product-details.types";

const AddToCartSection = ({
    quantity,
    inStock,
    onAddToCart,
    onBuyNow,
    onWishlist,
    showWishlist = true,
}: AddToCartSectionProps) => {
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
            }}
            className="space-y-6"
        >
            {/* Selected Quantity */}

            <div className="text-sm text-neutral-400">
                Selected Quantity:
                <span className="ml-2 font-semibold text-white">
                    {quantity}
                </span>
            </div>

            {/* Action Buttons */}

            <div className="flex flex-col gap-4 sm:flex-row">

                {/* Add To Cart */}

                <motion.button
                    type="button"
                    whileHover={
                        inStock
                            ? { scale: 1.02 }
                            : {}
                    }
                    whileTap={
                        inStock
                            ? { scale: 0.98 }
                            : {}
                    }
                    disabled={!inStock}
                    onClick={onAddToCart}
                    className="
                        flex
                        flex-1
                        items-center
                        justify-center
                        gap-3
                        rounded-2xl
                        bg-gradient-to-r
                        from-amber-500
                        to-orange-500
                        px-6
                        py-4
                        font-semibold
                        text-white
                        shadow-lg
                        transition
                        hover:shadow-amber-500/25
                        disabled:cursor-not-allowed
                        disabled:opacity-50
                    "
                >
                    <ShoppingCart size={20} />

                    Add to Cart
                </motion.button>

                {/* Buy Now */}

                <motion.button
                    type="button"
                    whileHover={
                        inStock
                            ? { scale: 1.02 }
                            : {}
                    }
                    whileTap={
                        inStock
                            ? { scale: 0.98 }
                            : {}
                    }
                    disabled={!inStock}
                    onClick={onBuyNow}
                    className="
                        flex
                        flex-1
                        items-center
                        justify-center
                        gap-3
                        rounded-2xl
                        border
                        border-amber-500
                        bg-neutral-900
                        px-6
                        py-4
                        font-semibold
                        text-amber-400
                        transition
                        hover:bg-amber-500/10
                        disabled:cursor-not-allowed
                        disabled:opacity-50
                    "
                >
                    <Zap size={20} />

                    Buy Now
                </motion.button>

                {/* Wishlist */}

                {showWishlist && (
                    <motion.button
                        type="button"
                        whileHover={{
                            scale: 1.05,
                        }}
                        whileTap={{
                            scale: 0.95,
                        }}
                        onClick={onWishlist}
                        className="
                            flex
                            h-14
                            w-14
                            items-center
                            justify-center
                            rounded-2xl
                            border
                            border-neutral-700
                            bg-neutral-900
                            text-neutral-300
                            transition
                            hover:border-red-500
                            hover:bg-red-500/10
                            hover:text-red-500
                        "
                        aria-label="Add to Wishlist"
                    >
                        <Heart size={20} />
                    </motion.button>
                )}
            </div>

            {/* Stock Status */}

            {!inStock && (
                <motion.div
                    initial={{
                        opacity: 0,
                    }}
                    animate={{
                        opacity: 1,
                    }}
                    className="
                        rounded-2xl
                        border
                        border-red-500/20
                        bg-red-500/10
                        px-4
                        py-3
                        text-sm
                        text-red-400
                    "
                >
                    This product is currently out of stock.
                </motion.div>
            )}
        </motion.div>
    );
};

export default AddToCartSection;