import type { LucideIcon } from "lucide-react";

export type ActivityType =
    | "Order"
    | "Product"
    | "Inventory"
    | "User";

export interface Activity {
    id: number;

    title: string;

    description: string;

    type: ActivityType;

    time: string;

    icon?: LucideIcon;
}

export interface RecentActivityProps {
    activities?: Activity[];
}