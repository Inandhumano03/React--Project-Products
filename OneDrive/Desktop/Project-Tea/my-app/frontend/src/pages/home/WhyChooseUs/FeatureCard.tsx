import { motion } from "framer-motion";

import FeatureIcon from "./FeatureIcon";
import type{ FeatureCardProps } from "./why-choose-us.types";
import { getFeatureColor } from "./why-choose-us.utils";

const FeatureCard = ({
    feature,
}: FeatureCardProps) => {
    const colors = getFeatureColor(
        feature.color as keyof typeof import("./why-choose-us.utils").FEATURE_COLORS
    );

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
            }}
            viewport={{
                once: true,
            }}
            transition={{
                duration: 0.35,
            }}
            className={`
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
            `}
        >
            {/* Background Gradient */}

            <div
                className={`
                    absolute
                    inset-0
                    opacity-0
                    transition-opacity
                    duration-500
                    group-hover:opacity-100
                    bg-gradient-to-br
                    ${colors.background}
                `}
            />

            {/* Content */}

            <div className="relative z-10 flex flex-col">
                <FeatureIcon
                    icon={feature.icon}
                    color={colors.icon}
                />

                <h3
                    className="
                        mt-6
                        text-xl
                        font-bold
                        text-black
                    "
                >
                    {feature.title}
                </h3>

                <p
                    className="
                        mt-3
                        leading-7
                        text-zinc-400
                    "
                >
                    {feature.description}
                </p>
            </div>
        </motion.article>
    );
};

export default FeatureCard;