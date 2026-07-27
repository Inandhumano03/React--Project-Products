import type{ ReactNode } from "react";

export interface SectionTitleProps {
  badge?: string;

  title: ReactNode;

  subtitle?: string;

  align?: "left" | "center";

  className?: string;
  
  centered?: boolean;
}