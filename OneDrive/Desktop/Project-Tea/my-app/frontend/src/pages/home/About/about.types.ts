import type{ ReactNode } from "react";

/* -------------------------------------------------------------------------- */
/*                                About Content                               */
/* -------------------------------------------------------------------------- */

export interface AboutContent {
    badge: string;

    title: string;

    subtitle: string;

    buttonText: string;

    buttonLink: string;
}

/* -------------------------------------------------------------------------- */
/*                              About Experience                              */
/* -------------------------------------------------------------------------- */

export interface AboutExperience {
    years: string;

    label: string;
}

/* -------------------------------------------------------------------------- */
/*                              About Highlight                               */
/* -------------------------------------------------------------------------- */

export interface AboutHighlight {
    id: number;

    title: string;

    icon: ReactNode;
}

/* -------------------------------------------------------------------------- */
/*                           Component Properties                             */
/* -------------------------------------------------------------------------- */

export interface AboutProps {
    highlights?: AboutHighlight[];
}

export interface AboutContentProps {
    content: AboutContent;

    highlights: AboutHighlight[];
}

export interface AboutImageProps {
    image: {
        src: string;
        alt: string;
    };

    experience: AboutExperience;
}

export interface AboutExperienceProps {
    experience: AboutExperience;
}

export interface AboutHighlightsProps {
    highlight: AboutHighlight;
}

/* -------------------------------------------------------------------------- */
/*                           Decorative Background                            */
/* -------------------------------------------------------------------------- */

export interface FloatingDecoration {
    id: number;

    icon: ReactNode;

    className?: string;
}