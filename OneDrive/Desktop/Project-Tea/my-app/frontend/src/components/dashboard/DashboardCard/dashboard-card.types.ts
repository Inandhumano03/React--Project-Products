import type { ReactNode } from "react";

export interface DashboardCardProps {
    title: string;

    subtitle?: string;

    children: ReactNode;

    action?: ReactNode;

    className?: string;
}