import { motion } from "framer-motion";

import type{ CategoryIconProps } from "./categories.types";

const CategoryIcon = ({
    icon,
    color,
}: CategoryIconProps) => {
    return (
        <motion.div
            whileHover={{
                rotate: -8,
                scale: 1.1,
            }}
            transition={{
                type: "spring",
                stiffness: 300,
                damping: 18,
            }}
            className={`
                flex
                h-16
                w-16
                items-center
                justify-center
                rounded-2xl
                backdrop-blur-md
                transition-all
                duration-300
                shadow-lg
                ${color}
            `}
        >
            {icon}
        </motion.div>
    );
};

export default CategoryIcon;