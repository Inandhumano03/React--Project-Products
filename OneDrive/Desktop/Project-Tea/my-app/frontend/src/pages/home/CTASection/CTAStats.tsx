import { motion } from "framer-motion";

import type{ CTAStatsProps } from "./cta.types";

const CTAStats = ({
    stats,
}: CTAStatsProps) => {
    return (
        <div
            className="
                mt-10
                grid
                grid-cols-3
                gap-6
            "
        >
            {stats.map((stat, index) => (
                <motion.div
                    key={stat.id}
                    initial={{
                        opacity: 0,
                        y: 20,
                    }}
                    whileInView={{
                        opacity: 1,
                        y: 0,
                    }}
                    viewport={{
                        once: true,
                    }}
                    transition={{
                        duration: 0.35,
                        delay: index * 0.1,
                    }}
                    className="
                        rounded-2xl
                        border
                        border-white/10
                        bg-white/5
                        px-6
                        py-5
                        text-center
                        backdrop-blur-lg
                        transition-all
                        duration-300
                        hover:border-amber-400/30
                        hover:bg-white/10
                        hover:-translate-y-1
                    "
                >
                    {/* Value */}

                    <h3
                        className="
                            text-3xl
                            font-bold
                            text-amber-400
                        "
                    >
                        {stat.value}
                    </h3>

                    {/* Label */}

                    <p
                        className="
                            mt-2
                            text-sm
                            text-zinc-400
                        "
                    >
                        {stat.label}
                    </p>
                </motion.div>
            ))}
        </div>
    );
};

export default CTAStats;