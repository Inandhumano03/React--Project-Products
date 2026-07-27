import { motion } from "framer-motion";

import Container from "../../../components/common/Container";

import CTAContent from "./CTAContent";
import CTAImage from "./CTAImage";

import {
    CTA_BUTTONS,
    CTA_CONTENT,
    CTA_DECORATIONS,
    CTA_IMAGE,
    CTA_STATS,
} from "./cta.utils";

import type{ CTASectionProps } from "./cta.types";

const CTASection = ({
    buttons = CTA_BUTTONS,
    stats = CTA_STATS,
}: CTASectionProps) => {
    return (
        <section
            id="cta"
            className="
                relative
                overflow-hidden
                py-24
            "
        >
            {/* Background Decorations */}

            {CTA_DECORATIONS.map((decoration) => (
                <motion.div
                    key={decoration.id}
                    animate={{
                        y: [0, -12, 0],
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
                <div
                    className="
                        grid
                        items-center
                        gap-16
                        lg:grid-cols-2
                    "
                >
                    {/* Content */}

                    <CTAContent
                        content={CTA_CONTENT}
                        buttons={buttons}
                        stats={stats}
                    />

                    {/* Promotional Image */}

                    <CTAImage
                        image={CTA_IMAGE}
                    />
                </div>
            </Container>
        </section>
    );
};

export default CTASection;