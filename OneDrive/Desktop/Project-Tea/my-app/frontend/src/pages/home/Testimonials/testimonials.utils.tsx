import { Quote, Sparkles } from "lucide-react";

import type{
    FloatingDecoration,
    Testimonial,
    TestimonialsContent,
} from "./testimonials.types";

/* -------------------------------------------------------------------------- */
/*                              SECTION CONTENT                               */
/* -------------------------------------------------------------------------- */

export const TESTIMONIALS_CONTENT: TestimonialsContent = {
    badge: "Testimonials",

    title: "Loved By Coffee Lovers\nEvery Single Day",

    subtitle:
        "From handcrafted beverages to freshly baked desserts, our customers keep coming back for the unforgettable experience we serve every day.",
};

/* -------------------------------------------------------------------------- */
/*                              TESTIMONIAL DATA                              */
/* -------------------------------------------------------------------------- */

export const TESTIMONIALS: Testimonial[] = [
    {
        id: 1,

        name: "Sarah Johnson",

        role: "Coffee Enthusiast",

        review:
            "Absolutely the best cappuccino I've ever had. The atmosphere is warm, the staff is welcoming, and every visit feels special.",

        avatar:
            "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&q=80",

        rating: 5,

        featured: true,
    },

    {
        id: 2,

        name: "Michael Chen",

        role: "Food Blogger",

        review:
            "The desserts are incredible and perfectly complement the coffee. Everything is beautifully presented and tastes amazing.",

        avatar:
            "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&q=80",

        rating: 5,

        featured: true,
    },

    {
        id: 3,

        name: "Emily Davis",

        role: "Remote Professional",

        review:
            "A perfect place to work while enjoying premium coffee. Great ambience, fast service, and consistently excellent quality.",

        avatar:
            "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&q=80",

        rating: 5,

        featured: true,
    },

    {
        id: 4,

        name: "David Wilson",

        role: "Coffee Collector",

        review:
            "Every cup reflects genuine craftsmanship. It's my favorite café for both relaxing weekends and casual business meetings.",

        avatar:
            "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&q=80",

        rating: 4.8,

        featured: false,
    },
];

/* -------------------------------------------------------------------------- */
/*                         DECORATIVE BACKGROUND ICONS                        */
/* -------------------------------------------------------------------------- */

export const TESTIMONIAL_DECORATIONS: FloatingDecoration[] = [
    {
        id: 1,

        icon: <Quote size={32} />,

        className:
            "top-16 left-12 text-amber-400/20",
    },

    {
        id: 2,

        icon: <Sparkles size={28} />,

        className:
            "bottom-12 right-10 text-amber-300/20",
    },
];

/* -------------------------------------------------------------------------- */
/*                              HELPER FUNCTIONS                              */
/* -------------------------------------------------------------------------- */

export const getTestimonials = () => TESTIMONIALS;

export const getFeaturedTestimonials = () =>
    TESTIMONIALS.filter(
        (testimonial) => testimonial.featured
    );

export const getTestimonialById = (
    id: number
) =>
    TESTIMONIALS.find(
        (testimonial) => testimonial.id === id
    );

export const getAverageRating = () => {
    const total = TESTIMONIALS.reduce(
        (sum, testimonial) => sum + testimonial.rating,
        0
    );

    return Number(
        (total / TESTIMONIALS.length).toFixed(1)
    );
};

/* -------------------------------------------------------------------------- */
/*                           FUTURE API PLACEHOLDER                           */
/* -------------------------------------------------------------------------- */

export const fetchTestimonials = async () => {
    /**
     * Future:
     *
     * const { data } = await axios.get("/testimonials");
     * return data;
     */

    return TESTIMONIALS;
};