import { motion } from "framer-motion";
import {
    TrendingDown,
    TrendingUp,
    Minus,
} from "lucide-react";

import type { StatsCardProps } from "./stats-card.types";

import { CARD_STYLES } from "./stats-card.utils";

const StatsCard = ({
    title,
    value,
    icon,
    change,
    changeType = "neutral",
    description,
    onClick,
}: StatsCardProps) => {
    const style =
        CARD_STYLES[changeType];

    return (
        <motion.div
            whileHover={{
                y: -6,
                scale: 1.02,
            }}
            transition={{
                duration: 0.2,
            }}
            onClick={onClick}
            className="
                group
                cursor-pointer
                rounded-2xl
                border
                border-[#2B2622]
                bg-[#171412]
                p-6
                shadow-lg
                transition-all
            "
        >
            {/* Header */}

            <div className="flex items-center justify-between">

                <div>

                    <p className="text-sm text-gray-400">
                        {title}
                    </p>

                    <h2 className="mt-2 text-3xl font-bold text-white">
                        {value}
                    </h2>

                </div>

                <div
                    className="
                        rounded-xl
                        bg-[#2B2622]
                        p-3
                        text-amber-400
                        transition-all
                        group-hover:scale-110
                    "
                >
                    {icon}
                </div>

            </div>

            {/* Footer */}

            {(change || description) && (

                <div className="mt-6 flex items-center justify-between">

                    {change && (

                        <div
                            className={`
                                flex
                                items-center
                                gap-1
                                rounded-full
                                px-3
                                py-1
                                text-xs
                                font-medium
                                ${style.bg}
                                ${style.text}
                            `}
                        >

                            {changeType ===
                                "increase" && (
                                <TrendingUp size={14} />
                            )}

                            {changeType ===
                                "decrease" && (
                                <TrendingDown size={14} />
                            )}

                            {changeType ===
                                "neutral" && (
                                <Minus size={14} />
                            )}

                            {change}

                        </div>

                    )}

                    {description && (

                        <p className="text-xs text-gray-500">

                            {description}

                        </p>

                    )}

                </div>

            )}

        </motion.div>
    );
};

export default StatsCard;