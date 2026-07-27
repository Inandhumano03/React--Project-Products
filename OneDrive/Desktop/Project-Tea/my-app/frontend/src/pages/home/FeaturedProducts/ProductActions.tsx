import { useState } from "react";
import { Heart, ShoppingBag } from "lucide-react";
import { motion } from "framer-motion";

import Button from "../../../components/common/Button";
import IconButton from "../../../components/common/IconButton";

import type {
    ProductActionsProps,
} from "./featured-products.types";

const ProductActions = ({
    onAddToCart,
    onWishlist,
}: ProductActionsProps) => {

    const [wishlisted, setWishlisted] =
        useState(false);

    /* -------------------------------------------------------------------------- */
    /*                              Wishlist                                      */
    /* -------------------------------------------------------------------------- */

    const handleWishlist = () => {

        setWishlisted(previous => !previous);

        onWishlist?.();

    };

    /* -------------------------------------------------------------------------- */
    /*                             Add To Cart                                    */
    /* -------------------------------------------------------------------------- */

    const handleAddToCart = () => {

        onAddToCart?.();

    };

    /* -------------------------------------------------------------------------- */

    return (

        <div
            className="
                mt-6
                flex
                items-center
                gap-3
            "
        >

            {/* Wishlist */}

            <motion.div
                whileTap={{ scale: 0.9 }}
                whileHover={{ scale: 1.08 }}
            >

                <IconButton
                    variant="glass"
                    size="md"
                    onClick={handleWishlist}
                    aria-label="Add to wishlist"
                    icon={
                        <Heart
                            size={18}
                            className={
                                wishlisted
                                    ? "fill-red-500 text-red-500 transition-colors"
                                    : "text-black transition-colors"
                            }
                        />
                    }
                />

            </motion.div>

            {/* Add To Cart */}

            <motion.div
                className="flex-1"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
            >

                <Button
                    fullWidth
                    variant="primary"
                    onClick={handleAddToCart}
                    leftIcon={
                        <ShoppingBag size={18} />
                    }
                >
                    ADD
                </Button>

            </motion.div>

        </div>

    );

};

export default ProductActions;