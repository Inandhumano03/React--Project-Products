import type{ ReactNode } from "react";

/* -------------------------------------------------------------------------- */
/*                               Category Type                                */
/* -------------------------------------------------------------------------- */

export type CategoryName =
    | "Coffee"
    | "Tea"
    | "Dessert";

/* -------------------------------------------------------------------------- */
/*                              Category Badge                                */
/* -------------------------------------------------------------------------- */

export interface CategoryBadge {
    text: string;

    color?: string;
}

/* -------------------------------------------------------------------------- */
/*                                  Category                                  */
/* -------------------------------------------------------------------------- */

export interface Category {
    id: number;

    name: CategoryName;

    description: string;

    image: string;

    icon: ReactNode;

    productCount: number;

    route: string;

    color: string;

    featured?: boolean;

    badge?: CategoryBadge;
}

/* -------------------------------------------------------------------------- */
/*                              Section Content                               */
/* -------------------------------------------------------------------------- */

export interface CategoriesContent {
    badge: string;

    title: string;

    subtitle: string;

    buttonText: string;

    buttonLink: string;
}

/* -------------------------------------------------------------------------- */
/*                            Component Properties                            */
/* -------------------------------------------------------------------------- */

export interface CategoryCardProps {
    category: Category;
}

export interface CategoryIconProps {
    icon: ReactNode;

    color: string;
}

export interface CategoryStatsProps {
    productCount: number;
}

export interface CategoriesProps {
    categories?: Category[];
}

/* -------------------------------------------------------------------------- */
/*                           Decorative Background                            */
/* -------------------------------------------------------------------------- */

export interface FloatingDecoration {
    id: number;

    icon: ReactNode;

    className?: string;
}