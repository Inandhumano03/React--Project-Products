import { motion } from "framer-motion";

import Container from "../../../components/common/Container";
import SectionTitle from "../../../components/common/SectionTitle";

import TestimonialCard from "./TestimonialCard";

import {
    TESTIMONIALS,
    TESTIMONIALS_CONTENT,
    TESTIMONIAL_DECORATIONS,
} from "./testimonials.utils";

import type{ TestimonialsProps } from "./testimonials.types";

const Testimonials = ({
    testimonials = TESTIMONIALS,
}: TestimonialsProps) => {
    return (
        <section
            id="testimonials"
            className="
                relative
                overflow-hidden
                py-24
            "
        >
            {/* Background Decorations */}

            {TESTIMONIAL_DECORATIONS.map((decoration) => (
                <motion.div
                    key={decoration.id}
                    animate={{
                        y: [0, -15, 0],
                    }}
                    transition={{
                        duration: 6,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className={`
                        absolute
                        pointer-events-none
                        ${decoration.className}
                    `}
                >
                    {decoration.icon}
                </motion.div>
            ))}

            <Container>
                {/* Section Header */}

                <SectionTitle
                    badge={TESTIMONIALS_CONTENT.badge}
                    title={TESTIMONIALS_CONTENT.title}
                    subtitle={TESTIMONIALS_CONTENT.subtitle}
                    centered
                />

                {/* Testimonials Grid */}

                <div
                    className="
                        mt-16
                        grid
                        gap-8
                        md:grid-cols-2
                        xl:grid-cols-4
                    "
                >
                    {testimonials.map((testimonial) => (
                        <TestimonialCard
                            key={testimonial.id}
                            testimonial={testimonial}
                        />
                    ))}
                </div>
            </Container>
        </section>
    );
};

export default Testimonials;