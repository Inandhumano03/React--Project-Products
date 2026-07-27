import { motion } from "framer-motion";
import {
    Coffee,
    Search,
    RotateCcw,
} from "lucide-react";

interface EmptyStateProps {
    title?: string;
    description?: string;
    onReset?: () => void;
}

const EmptyState = ({
    title = "No Products Found",
    description = "We couldn't find anything matching your search or selected category.",
    onReset,
}: EmptyStateProps) => {
    return (
        <motion.section
            initial={{
                opacity: 0,
                y: 20,
            }}
            animate={{
                opacity: 1,
                y: 0,
            }}
            transition={{
                duration: 0.5,
            }}
            className="
                flex
                flex-col
                items-center
                justify-center
                rounded-[32px]
                border
                border-white/10
                bg-white/5
                px-8
                py-24
                text-center
                backdrop-blur-xl
            "
        >
            {/* Icon */}

            <div className="relative">

                <div
                    className="
                        absolute
                        inset-0
                        rounded-full
                        bg-amber-500/20
                        blur-2xl
                    "
                />

                <div
                    className="
                        relative
                        flex
                        h-28
                        w-28
                        items-center
                        justify-center
                        rounded-full
                        border
                        border-amber-500/20
                        bg-amber-500/10
                    "
                >
                    <Coffee
                        size={42}
                        className="text-amber-400"
                    />
                </div>

            </div>

            {/* Heading */}

            <h2
                className="
                    mt-8
                    text-3xl
                    font-bold
                    text-white
                "
            >
                {title}
            </h2>

            {/* Description */}

            <p
                className="
                    mt-4
                    max-w-xl
                    text-neutral-400
                    leading-7
                "
            >
                {description}
            </p>

            {/* Suggestions */}

            <div
                className="
                    mt-10
                    flex
                    flex-wrap
                    justify-center
                    gap-3
                "
            >
                <span
                    className="
                        rounded-full
                        border
                        border-white/10
                        bg-white/5
                        px-5
                        py-2
                        text-sm
                        text-neutral-300
                    "
                >
                    <Search
                        size={14}
                        className="mr-2 inline"
                    />
                    Espresso
                </span>

                <span
                    className="
                        rounded-full
                        border
                        border-white/10
                        bg-white/5
                        px-5
                        py-2
                        text-sm
                        text-neutral-300
                    "
                >
                    Cappuccino
                </span>

                <span
                    className="
                        rounded-full
                        border
                        border-white/10
                        bg-white/5
                        px-5
                        py-2
                        text-sm
                        text-neutral-300
                    "
                >
                    Cheesecake
                </span>

            </div>

            {/* Reset Button */}

            {onReset && (
                <button
                    onClick={onReset}
                    className="
                        mt-10
                        inline-flex
                        items-center
                        gap-3
                        rounded-2xl
                        bg-gradient-to-r
                        from-amber-500
                        to-orange-500
                        px-7
                        py-4
                        font-semibold
                        text-black
                        transition
                        hover:scale-105
                    "
                >
                    <RotateCcw size={18} />

                    Reset Filters
                </button>
            )}

        </motion.section>
    );
};

export default EmptyState;