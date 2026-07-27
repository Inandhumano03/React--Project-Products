import { motion } from "framer-motion";

import type{ FeatureIconProps } from "./why-choose-us.types";

const FeatureIcon = ({
    icon,
    color,
}: FeatureIconProps) => {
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
                shadow-lg
                transition-all
                duration-300
                ${color}
            `}
        >
            {icon}
        </motion.div>
    );
};

export default FeatureIcon;