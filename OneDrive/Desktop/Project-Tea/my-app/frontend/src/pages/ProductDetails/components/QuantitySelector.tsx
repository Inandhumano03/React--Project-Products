import { motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";

import type {
    QuantitySelectorProps,
} from "../product-details.types";

import {
    MIN_QUANTITY,
    MAX_QUANTITY,
} from "../product-details.utils";

const QuantitySelector = ({
    quantity,
    onIncrease,
    onDecrease,
    min = MIN_QUANTITY,
    max = MAX_QUANTITY,
}: QuantitySelectorProps) => {
    const canDecrease = quantity > min;
    const canIncrease = quantity < max;

    return (
        <motion.div
            initial={{
                opacity: 0,
                y: 15,
            }}
            animate={{
                opacity: 1,
                y: 0,
            }}
            transition={{
                duration: 0.3,
            }}
            className="space-y-3"
        >
            <h3
                className="
                    text-sm
                    font-semibold
                    uppercase
                    tracking-wide
                    text-neutral-400
                "
            >
                Quantity
            </h3>

            <div
                className="
                    inline-flex
                    items-center
                    overflow-hidden
                    rounded-2xl
                    border
                    border-neutral-800
                    bg-neutral-900
                "
            >
                {/* Decrease */}

                <motion.button
                    type="button"
                    whileHover={{
                        scale: canDecrease
                            ? 1.05
                            : 1,
                    }}
                    whileTap={{
                        scale: canDecrease
                            ? 0.95
                            : 1,
                    }}
                    disabled={!canDecrease}
                    onClick={onDecrease}
                    aria-label="Decrease quantity"
                    className="
                        flex
                        h-14
                        w-14
                        items-center
                        justify-center
                        text-neutral-300
                        transition
                        hover:bg-neutral-800
                        disabled:cursor-not-allowed
                        disabled:opacity-40
                    "
                >
                    <Minus size={18} />
                </motion.button>

                {/* Quantity */}

                <div
                    className="
                        flex
                        h-14
                        min-w-[70px]
                        items-center
                        justify-center
                        border-x
                        border-neutral-800
                        px-4
                    "
                >
                    <span
                        className="
                            text-lg
                            font-bold
                            text-white
                        "
                    >
                        {quantity}
                    </span>
                </div>

                {/* Increase */}

                <motion.button
                    type="button"
                    whileHover={{
                        scale: canIncrease
                            ? 1.05
                            : 1,
                    }}
                    whileTap={{
                        scale: canIncrease
                            ? 0.95
                            : 1,
                    }}
                    disabled={!canIncrease}
                    onClick={onIncrease}
                    aria-label="Increase quantity"
                    className="
                        flex
                        h-14
                        w-14
                        items-center
                        justify-center
                        text-neutral-300
                        transition
                        hover:bg-neutral-800
                        disabled:cursor-not-allowed
                        disabled:opacity-40
                    "
                >
                    <Plus size={18} />
                </motion.button>
            </div>

            <p
                className="
                    text-sm
                    text-neutral-500
                "
            >
                Minimum {min} • Maximum {max}
            </p>
        </motion.div>
    );
};

export default QuantitySelector;