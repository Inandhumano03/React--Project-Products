import { motion } from "framer-motion";
import type{ CardProps } from "./card.types";

const Card = ({
  children,
  variant = "glass",
  hover = true,
  padding = "md",
  className = "",
  ...props
}: CardProps) => {
  const variants = {
    default: `
      bg-[#1B1613]
      border
      border-[#3A2F2B]
    `,

    glass: `
      bg-white/5
      backdrop-blur-xl
      border
      border-white/10
    `,

    outline: `
      bg-transparent
      border
      border-amber-500/30
    `,
  };

  const paddings = {
    none: "",

    sm: "p-4",

    md: "p-6",

    lg: "p-8",
  };

  return (
    <motion.div
      whileHover={
        hover
          ? {
              y: -8,
              scale: 1.02,
            }
          : undefined
      }
      transition={{
        duration: 0.25,
      }}
      className={`
        rounded-3xl
        shadow-xl
        shadow-black/30
        transition-all
        duration-300

        ${variants[variant]}

        ${paddings[padding]}

        ${className}
      `}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default Card;