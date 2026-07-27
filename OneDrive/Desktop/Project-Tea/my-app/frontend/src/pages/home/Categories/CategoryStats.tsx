import { motion } from "framer-motion";
import { Package } from "lucide-react";

import type{ CategoryStatsProps } from "./categories.types";

const CategoryStats = ({
    productCount,
}: CategoryStatsProps) => {
    return (
        <motion.div
            whileHover={{
                scale: 1.03,
            }}
            transition={{
                duration: 0.2,
            }}
            className="
                flex
                items-center
                gap-2
            "
        >
            <Package
                size={16}
                className="text-amber-400"
            />

            <span
                className="
                    text-sm
                    font-medium
                    text-zinc-300
                "
            >
                {productCount}
                {" "}
                {productCount === 1
                    ? "Product"
                    : "Products"}
            </span>
        </motion.div>
    );
};

export default CategoryStats;