import { motion } from "framer-motion";

import type{ FeatureStatsProps } from "./why-choose-us.types";

const FeatureStats = ({
    stat,
}: FeatureStatsProps) => {
    return (
        <motion.div
            initial={{
                opacity: 0,
                y: 20,
            }}
            whileInView={{
                opacity: 1,
                y: 0,
            }}
            whileHover={{
                y: -6,
                scale: 1.03,
            }}
            viewport={{
                once: true,
            }}
            transition={{
                duration: 0.35,
            }}
            className="
                rounded-3xl
                border
                border-white/10
                bg-white/5
                p-6
                text-center
                backdrop-blur-xl
                transition-all
                duration-300
                hover:border-amber-400/30
                hover:shadow-xl
                hover:shadow-amber-500/10
            "
        >
            {/* Value */}

            <motion.h3
                initial={{
                    scale: 0.8,
                }}
                whileInView={{
                    scale: 1,
                }}
                transition={{
                    delay: 0.1,
                    duration: 0.3,
                }}
                className="
                    text-4xl
                    font-extrabold
                    text-amber-400
                "
            >
                {stat.value}
            </motion.h3>

            {/* Label */}

            <p
                className="
                    mt-3
                    text-sm
                    font-medium
                    tracking-wide
                    text-zinc-400
                "
            >
                {stat.label}
            </p>
        </motion.div>
    );
};

export default FeatureStats;