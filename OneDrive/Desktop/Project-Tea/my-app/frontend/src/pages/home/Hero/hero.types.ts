import type{ ReactNode } from "react";

export interface HeroStat {
  id: number;
  value: string;
  label: string;
}

export interface HeroButton {
  text: string;
  href: string;
  variant: "primary" | "secondary";
}

export interface FloatingBadge {
  id: number;
  title: string;
  icon: ReactNode;
  className?: string;
}

export interface HeroContentProps {
  title: string;
  subtitle: string;
  description: string;
}

export interface HeroImageProps {
  image: File;
}

export interface HeroStatsProps {
  stats: HeroStat[];
}

export interface HeroBadgeProps {
  children: ReactNode;
}