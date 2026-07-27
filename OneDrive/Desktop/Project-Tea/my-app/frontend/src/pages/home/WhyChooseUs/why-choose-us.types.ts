import type{ ReactNode } from "react";

/* -------------------------------------------------------------------------- */
/*                                  Feature                                   */
/* -------------------------------------------------------------------------- */

export interface Feature {
    id: number;

    title: string;

    description: string;

    icon: ReactNode;

    color: string;

    featured?: boolean;
}

/* -------------------------------------------------------------------------- */
/*                              Section Content                               */
/* -------------------------------------------------------------------------- */

export interface WhyChooseUsContent {
    badge: string;

    title: string;

    subtitle: string;
}

/* -------------------------------------------------------------------------- */
/*                                   Stats                                    */
/* -------------------------------------------------------------------------- */

export interface FeatureStat {
    id: number;

    value: string;

    label: string;
}

/* -------------------------------------------------------------------------- */
/*                            Component Properties                            */
/* -------------------------------------------------------------------------- */

export interface FeatureCardProps {
    feature: Feature;
}

export interface FeatureIconProps {
    icon: ReactNode;

    color: string;
}

export interface FeatureStatsProps {
    stat: FeatureStat;
}

export interface WhyChooseUsProps {
    features?: Feature[];
}

/* -------------------------------------------------------------------------- */
/*                           Decorative Background                            */
/* -------------------------------------------------------------------------- */

export interface FloatingDecoration {
    id: number;

    icon: ReactNode;

    className?: string;
}