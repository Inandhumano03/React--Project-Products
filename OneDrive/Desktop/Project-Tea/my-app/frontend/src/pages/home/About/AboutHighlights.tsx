import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

import type{ AboutHighlightsProps } from "./about.types";

const AboutHighlights = ({
    highlight,
}: AboutHighlightsProps) => {
    return (
        <motion.div
            initial={{
                opacity: 0,
                x: -20,
            }}
            whileInView={{
                opacity: 1,
                x: 0,
            }}
            viewport={{
                once: true,
            }}
            transition={{
                duration: 0.35,
            }}
            whileHover={{
                x: 6,
            }}
            className="
                group
                flex
                items-center
                gap-4
            "
        >
            {/* Icon */}

            <div
                className="
                    flex
                    h-11
                    w-11
                    items-center
                    justify-center
                    rounded-full
                    bg-amber-500/10
                    text-amber-400
                    transition-all
                    duration-300
                    group-hover:bg-amber-500/20
                    group-hover:scale-110
                "
            >
                {highlight.icon ?? <CheckCircle2 size={20} />}
            </div>

            {/* Title */}

            <p
                className="
                    text-base
                    font-medium
                    text-zinc-300
                    transition-colors
                    duration-300
                    group-hover:text-black
                "
            >
                {highlight.title}
            </p>
        </motion.div>
    );
};

export default AboutHighlights;