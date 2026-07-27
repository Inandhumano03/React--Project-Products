import type { ReactNode } from "react";

export interface StatsCardProps {
    title: string;
    value: number | string;

    icon: ReactNode;

    change?: string;

    changeType?: "increase" | "decrease" | "neutral";

    description?: string;

    onClick?: () => void;
    trend?: "up" | "down";
}