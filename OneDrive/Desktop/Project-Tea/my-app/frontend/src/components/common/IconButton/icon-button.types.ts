import type { HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";

export interface IconButtonProps extends HTMLMotionProps<"button"> {
  icon: ReactNode;
  badge?: number;
  size?: "sm" | "md" | "lg";
  variant?: "ghost" | "glass" | "filled";
  className?: string;
}