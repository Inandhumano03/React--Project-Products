import { motion } from "framer-motion";
import { Quote } from "lucide-react";

import TestimonialAvatar from "./TestimonialAvatar";
import TestimonialRating from "./TestimonialRating";

import type{ TestimonialCardProps } from "./testimonials.types";

const TestimonialCard = ({
    testimonial,
}: TestimonialCardProps) => {
    return (
        <motion.article
            initial={{
                opacity: 0,
                y: 30,
            }}
            whileInView={{
                opacity: 1,
                y: 0,
            }}
            whileHover={{
                y: -8,
                scale: 1.02,
            }}
            viewport={{
                once: true,
            }}
            transition={{
                duration: 0.35,
            }}
            className="
                group
                relative
                overflow-hidden
                rounded-3xl
                border
                border-white/10
                bg-white/5
                p-8
                backdrop-blur-xl
                transition-all
                duration-300
                hover:border-amber-400/30
                hover:shadow-2xl
                hover:shadow-amber-500/10
            "
        >
            {/* Quote Icon */}

            <Quote
                size={48}
                className="
                    absolute
                    -top-2
                    -right-2
                    text-amber-400/10
                    transition-transform
                    duration-300
                    group-hover:scale-110
                "
            />

            {/* Rating */}

            <TestimonialRating
                rating={testimonial.rating}
            />

            {/* Review */}

            <blockquote
                className="
                    mt-6
                    text-base
                    leading-8
                    text-zinc-300
                "
            >
                "{testimonial.review}"
            </blockquote>

            {/* Customer */}

            <div
                className="
                    mt-8
                    flex
                    items-center
                    gap-4
                "
            >
                <TestimonialAvatar
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    name={testimonial.name}
                />

                <div>
                    <h4
                        className="
                            text-lg
                            font-semibold
                            text-black
                        "
                    >
                        {testimonial.name}
                    </h4>

                    <p
                        className="
                            text-sm
                            text-zinc-400
                        "
                    >
                        {testimonial.role}
                    </p>
                </div>
            </div>
        </motion.article>
    );
};

export default TestimonialCard;