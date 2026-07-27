import type{ ReactNode } from "react";

/* -------------------------------------------------------------------------- */
/*                              Testimonial Model                             */
/* -------------------------------------------------------------------------- */

export interface Testimonial {
    id: number;

    name: string;

    role: string;

    review: string;

    avatar: string;

    rating: number;

    featured?: boolean;
}

/* -------------------------------------------------------------------------- */
/*                              Section Content                               */
/* -------------------------------------------------------------------------- */

export interface TestimonialsContent {
    badge: string;

    title: string;

    subtitle: string;
}

/* -------------------------------------------------------------------------- */
/*                           Component Properties                             */
/* -------------------------------------------------------------------------- */

export interface TestimonialsProps {
    testimonials?: Testimonial[];
}

export interface TestimonialCardProps {
    testimonial: Testimonial;
}

export interface TestimonialAvatarProps {
    src: string;

    alt: string;

    name: string;
}

export interface TestimonialRatingProps {
    rating: number;
}

/* -------------------------------------------------------------------------- */
/*                         Decorative Background Icons                        */
/* -------------------------------------------------------------------------- */

export interface FloatingDecoration {
    id: number;

    icon: ReactNode;

    className?: string;
}