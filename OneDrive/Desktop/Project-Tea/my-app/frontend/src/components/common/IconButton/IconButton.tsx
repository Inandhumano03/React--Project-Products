import { motion } from "framer-motion";
import type{ IconButtonProps } from "./icon-button.types";

const IconButton = ({
  icon,
  badge,
  size = "md",
  variant = "ghost",
  className = "",
  ...props
}: IconButtonProps) => {
  const sizes = {
    sm: "h-9 w-9",
    md: "h-11 w-11",
    lg: "h-12 w-12",
  };

  const variants = {
    ghost:
      "bg-transparent hover:bg-white/10",

    glass:
      "bg-white/5 backdrop-blur-xl border border-white/10",

    filled:
      "bg-amber-500 hover:bg-amber-600 text-black",
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`
        relative
        flex
        items-center
        justify-center
        rounded-full
        transition-all
        duration-300
        ${sizes[size]}
        ${variants[variant]}
        ${className}
      `}
      {...props}
    >
      {icon}

      {badge !== undefined && badge > 0 && (
        <span
          className="
            absolute
            -right-1
            -top-1
            flex
            h-5
            w-5
            items-center
            justify-center
            rounded-full
            bg-red-500
            text-xs
            text-whi
          "
        >
          {badge > 99 ? "99+" : badge}
        </span>
      )}
    </motion.button>
  );
};

export default IconButton;