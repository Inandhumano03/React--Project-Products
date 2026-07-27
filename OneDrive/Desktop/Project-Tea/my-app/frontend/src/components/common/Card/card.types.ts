import type { HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";

export interface CardProps extends HTMLMotionProps<"div"> {
  children: ReactNode;
  variant?: "default" | "glass" | "outline";
  hover?: boolean;
  padding?: "none" | "sm" | "md" | "lg";
  className?: string;
}