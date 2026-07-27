import { Star } from "lucide-react";
import { motion } from "framer-motion";

import type{ ProductRatingProps } from "./featured-products.types";

const ProductRating = ({
    rating,
    reviews,
}: ProductRatingProps) => {
    return (
        <motion.div
            whileHover={{
                scale: 1.03,
            }}
            className="
                flex
                items-center
                gap-2
            "
        >
            <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, index) => (
                    <Star
                        key={index}
                        size={15}
                        className={
                            index < Math.round(rating)
                                ? "fill-amber-400 text-amber-400"
                                : "text-zinc-600"
                        }
                    />
                ))}
            </div>

            <span
                className="
                    text-sm
                    font-semibold
                    text-black
                "
            >
                {rating.toFixed(1)}
            </span>

            <span
                className="
                    text-sm
                    text-zinc-400
                "
            >
                ({reviews})
            </span>
        </motion.div>
    );
};

export default ProductRating;