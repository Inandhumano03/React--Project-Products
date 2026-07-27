import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import type{ QuickAction } from "./quick-actions.types";

interface Props {
    action: QuickAction;
}

const QuickActionButton = ({ action }: Props) => {
    const Icon = action.icon;

    return (
        <motion.button
            whileHover={{
                y: -4,
                scale: 1.02,
            }}
            whileTap={{
                scale: 0.97,
            }}
            onClick={action.onClick}
            className="
                group
                flex
                w-full
                items-center
                justify-between
                rounded-xl
                border
                border-[#2B2622]
                bg-[#1B1715]
                p-4
                transition-all
                hover:border-amber-500
            "
        >
            <div className="flex items-center gap-4">

                <div
                    className="
                        rounded-lg
                        bg-amber-500/10
                        p-3
                        text-amber-400
                    "
                >
                    <Icon size={22} />
                </div>

                <div className="text-left">

                    <h3 className="font-semibold text-white">
                        {action.title}
                    </h3>

                    <p className="text-sm text-gray-400">
                        {action.description}
                    </p>

                </div>

            </div>

            <ArrowRight
                size={18}
                className="
                    text-gray-500
                    transition-all
                    group-hover:translate-x-1
                    group-hover:text-white
                "
            />
        </motion.button>
    );
};

export default QuickActionButton;