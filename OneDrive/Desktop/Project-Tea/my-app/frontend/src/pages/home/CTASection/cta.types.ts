import type{ ReactNode } from "react";

/* -------------------------------------------------------------------------- */
/*                                CTA Content                                 */
/* -------------------------------------------------------------------------- */

export interface CTAContent {
    badge: string;

    title: string;

    subtitle: string;
}

/* -------------------------------------------------------------------------- */
/*                                CTA Button                                  */
/* -------------------------------------------------------------------------- */

export interface CTAButton {
    id: number;

    label: string;

    href: string;

    variant: "primary" | "secondary";

    external?: boolean;
}

/* -------------------------------------------------------------------------- */
/*                                 CTA Stats                                  */
/* -------------------------------------------------------------------------- */

export interface CTAStat {
    id: number;

    value: string;

    label: string;
}

/* -------------------------------------------------------------------------- */
/*                                 CTA Image                                  */
/* -------------------------------------------------------------------------- */

export interface CTAImage {
    src: string;

    alt: string;
}

/* -------------------------------------------------------------------------- */
/*                           Component Properties                             */
/* -------------------------------------------------------------------------- */

export interface CTASectionProps {
    buttons?: CTAButton[];

    stats?: CTAStat[];
}

export interface CTAContentProps {
    content: CTAContent;

    buttons: CTAButton[];

    stats: CTAStat[];
}

export interface CTAActionsProps {
    buttons: CTAButton[];
}

export interface CTAStatsProps {
    stats: CTAStat[];
}

export interface CTAImageProps {
    image: CTAImage;
}

/* -------------------------------------------------------------------------- */
/*                         Decorative Background Icons                        */
/* -------------------------------------------------------------------------- */

export interface FloatingDecoration {
    id: number;

    icon: ReactNode;

    className?: string;
}