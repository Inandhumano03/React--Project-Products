import { motion } from "framer-motion";
import { Star } from "lucide-react";

import type{ TestimonialRatingProps } from "./testimonials.types";

const MAX_RATING = 5;

const TestimonialRating = ({
    rating,
}: TestimonialRatingProps) => {
    return (
        <div className="flex items-center gap-3">
            {/* Stars */}

            <div className="flex items-center gap-1">
                {Array.from({ length: MAX_RATING }).map((_, index) => {
                    const filled = index < Math.round(rating);

                    return (
                        <motion.div
                            key={index}
                            whileHover={{
                                scale: 1.2,
                                rotate: -8,
                            }}
                            transition={{
                                duration: 0.2,
                            }}
                        >
                            <Star
                                size={18}
                                className={
                                    filled
                                        ? "fill-amber-400 text-amber-400"
                                        : "text-zinc-500"
                                }
                            />
                        </motion.div>
                    );
                })}
            </div>

            {/* Numeric Rating */}

            <span
                className="
                    text-sm
                    font-semibold
                    text-zinc-300
                "
            >
                {rating.toFixed(1)}
            </span>
        </div>
    );
};

export default TestimonialRating;