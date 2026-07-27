import {
    Search,
    X,
} from "lucide-react";

import { motion } from "framer-motion";

import type {
    SearchBarProps,
} from "../menu.types";

const SearchBar = ({
    value,
    onChange,
    placeholder = "Search coffee, tea, desserts...",
}: SearchBarProps) => {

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
                delay: 0.2,
            }}
            className="mx-auto mb-14 max-w-4xl"
        >

            <div
                className="
                    flex
                    items-center
                    rounded-3xl
                    border
                    border-white/10
                    bg-white/5
                    px-5
                    backdrop-blur-2xl
                    shadow-2xl
                    transition
                    focus-within:border-amber-400
                    focus-within:shadow-amber-500/20
                "
            >

                <Search
                    size={22}
                    className="text-neutral-500"
                />

                <input
                    value={value}
                    onChange={(e) =>
                        onChange(e.target.value)
                    }
                    placeholder={placeholder}
                    className="
                        h-16
                        w-full
                        bg-transparent
                        px-5
                        text-white
                        placeholder:text-neutral-500
                        outline-none
                    "
                />

                {/* Shortcut */}

                {!value && (

                    <div className="hidden rounded-xl border border-white/10 bg-white/5 px-3 py-1 text-xs text-neutral-500 md:block">

                        Ctrl + K

                    </div>

                )}

                {value && (

                    <button
                        onClick={() =>
                            onChange("")
                        }
                        className="ml-3 rounded-full p-2 transition hover:bg-white/10"
                    >

                        <X
                            size={18}
                            className="text-neutral-400"
                        />

                    </button>

                )}

            </div>

            {/* Search hint */}

            <div className="mt-4 flex flex-wrap justify-center gap-3 text-sm">

                <span className="rounded-full bg-white/5 px-4 py-2 text-neutral-400">

                    Espresso

                </span>

                <span className="rounded-full bg-white/5 px-4 py-2 text-neutral-400">

                    Cappuccino

                </span>

                <span className="rounded-full bg-white/5 px-4 py-2 text-neutral-400">

                    Cheesecake

                </span>

                <span className="rounded-full bg-white/5 px-4 py-2 text-neutral-400">

                    Matcha

                </span>

            </div>

        </motion.div>

    );
};

export default SearchBar;