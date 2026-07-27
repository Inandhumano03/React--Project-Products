import { motion } from "framer-motion";
import type { HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";
export interface ButtonProps
   extends HTMLMotionProps<"button"> {
  children: ReactNode;

  variant?: "primary" | "secondary" | "outline";

  size?: "sm" | "md" | "lg";

  fullWidth?: boolean;

  leftIcon?: ReactNode;

  rightIcon?: ReactNode;

  className?: string;

}

const Button = ({
  children,
  type = "button",
  variant = "primary",
  size = "md",
  fullWidth = false,
  leftIcon,
  rightIcon,
  className = "",
  disabled = false,
  ...props
}: ButtonProps) => {
  const variants = {
    primary:
      "bg-amber-600 hover:bg-amber-700 text-black shadow-lg",

    secondary:
      "bg-neutral-800 hover:bg-neutral-700 text-black",

    outline:
      "border border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-black",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",

    md: "px-6 py-3 text-base",

    lg: "px-8 py-4 text-lg",
  };

  return (
    <motion.button
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.2 }}
      type={type}
      disabled={disabled}
      className={`
        inline-flex
        items-center
        justify-center
        gap-2
        rounded-full
        font-medium
        transition-all
        duration-300
        disabled:opacity-50
        disabled:cursor-not-allowed
        ${variants[variant]}
        ${sizes[size]}
        ${fullWidth ? "w-full" : ""}
        ${className}
      `}
      {...props}
    >
      {leftIcon && <span>{leftIcon}</span>}

      <span>{children}</span>

      {rightIcon && <span>{rightIcon}</span>}
    </motion.button>
  );
};

export default Button;