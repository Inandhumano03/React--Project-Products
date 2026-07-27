import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { useState } from "react";

import type{ SearchBarProps } from "./topbar.types";
import { SEARCH_PLACEHOLDER } from "./topbar.utils";

const SearchBar = ({
    placeholder = SEARCH_PLACEHOLDER,
    onSearch,
}: SearchBarProps) => {
    const [search, setSearch] = useState("");

    const handleChange = (
        event: React.ChangeEvent<HTMLInputElement>
    ) => {
        const value = event.target.value;
        setSearch(value);
        onSearch?.(value);
    };

    return (
        <motion.div
            whileFocus={{ scale: 1.02 }}
            className="relative w-full max-w-md"
        >
            <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
                value={search}
                onChange={handleChange}
                placeholder={placeholder}
                className="
                    w-full
                    rounded-xl
                    border
                    border-[#2B2622]
                    bg-[#171412]
                    py-3
                    pl-11
                    pr-4
                    text-sm
                    text-black
                    outline-none
                    transition
                    focus:border-amber-500
                "
            />
        </motion.div>
    );
};

export default SearchBar;