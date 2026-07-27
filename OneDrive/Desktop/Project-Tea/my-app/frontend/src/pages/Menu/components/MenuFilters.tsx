import { motion } from "framer-motion";
import {
    Coffee,
    CupSoda,
    CakeSlice,
    Grid2x2,
} from "lucide-react";

import { MENU_FILTERS } from "../menu.utils";
import type {
    MenuFiltersProps,
} from "../menu.types";

const icons = {
    ALL: <Grid2x2 size={18} />,
    COFFEE: <Coffee size={18} />,
    TEA: <CupSoda size={18} />,
    DESSERT: <CakeSlice size={18} />,
};

const MenuFilters = ({
    selected,
    onSelect,
}: MenuFiltersProps) => {
    return (
        <motion.div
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
                delay: 0.3,
            }}
            className="mb-16"
        >
            <div className="flex flex-wrap items-center justify-center gap-4">

                {MENU_FILTERS.map((filter) => {

                    const active =
                        selected === filter.value;

                    return (
                        <motion.button
                            key={filter.value}
                            whileHover={{
                                y: -3,
                                scale: 1.03,
                            }}
                            whileTap={{
                                scale: 0.96,
                            }}
                            onClick={() =>
                                onSelect(filter.value)
                            }
                            className={`
                                relative
                                flex
                                items-center
                                gap-3
                                overflow-hidden
                                rounded-full
                                border
                                px-6
                                py-3
                                text-sm
                                font-semibold
                                transition-all
                                duration-300

                                ${
                                    active
                                        ? `
                                            border-amber-400
                                            bg-gradient-to-r
                                            from-amber-500
                                            to-orange-500
                                            text-white
                                            shadow-xl
                                            shadow-amber-500/25
                                        `
                                        : `
                                            border-white/10
                                            bg-white/5
                                            text-neutral-300
                                            backdrop-blur-xl
                                            hover:border-amber-500/40
                                            hover:bg-white/10
                                        `
                                }
                            `}
                        >
                            {icons[
                                filter.value as keyof typeof icons
                            ]}

                            {filter.label}

                            {active && (
                                <motion.div
                                    layoutId="filter-pill"
                                    className="
                                        absolute
                                        inset-0
                                        -z-10
                                        rounded-full
                                        bg-gradient-to-r
                                        from-amber-500
                                        to-orange-500
                                    "
                                    transition={{
                                        type: "spring",
                                        stiffness: 300,
                                        damping: 25,
                                    }}
                                />
                            )}
                        </motion.button>
                    );
                })}

            </div>
        </motion.div>
    );
};

export default MenuFilters;