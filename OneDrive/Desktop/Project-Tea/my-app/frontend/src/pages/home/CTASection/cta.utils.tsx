import {
    CalendarDays,
    Coffee,
    ShoppingBag,
    Sparkles,
} from "lucide-react";

import type{
    CTAButton,
    CTAContent,
    CTAImage,
    CTAStat,
    FloatingDecoration,
} from "./cta.types";

/* -------------------------------------------------------------------------- */
/*                               SECTION CONTENT                              */
/* -------------------------------------------------------------------------- */

export const CTA_CONTENT: CTAContent = {
    badge: "Ready To Visit?",

    title: "Freshly Brewed Happiness\nAwaits You",

    subtitle:
        "Whether you're craving a handcrafted coffee, delicious desserts, or a cozy place to unwind, we're ready to welcome you every day.",
};

/* -------------------------------------------------------------------------- */
/*                                 CTA BUTTONS                                */
/* -------------------------------------------------------------------------- */

export const CTA_BUTTONS: CTAButton[] = [
    {
        id: 1,

        label: "Order Now",

        href: "/menu",

        variant: "primary",
    },
];

/* -------------------------------------------------------------------------- */
/*                                  CTA STATS                                 */
/* -------------------------------------------------------------------------- */

export const CTA_STATS: CTAStat[] = [
    {
        id: 1,

        value: "12K+",

        label: "Happy Customers",
    },

    {
        id: 2,

        value: "150+",

        label: "Coffee Recipes",
    },

    {
        id: 3,

        value: "4.9★",

        label: "Average Rating",
    },
];

/* -------------------------------------------------------------------------- */
/*                                  CTA IMAGE                                 */
/* -------------------------------------------------------------------------- */

export const CTA_IMAGE: CTAImage = {
    src: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=900&q=80",

    alt: "Premium handcrafted coffee served in the café",
};

/* -------------------------------------------------------------------------- */
/*                         DECORATIVE BACKGROUND ICONS                        */
/* -------------------------------------------------------------------------- */

export const CTA_DECORATIONS: FloatingDecoration[] = [
    {
        id: 1,

        icon: <Coffee size={34} />,

        className:
            "top-10 left-10 text-amber-400/20",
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

export const getCTAContent = () => CTA_CONTENT;

export const getCTAButtons = () => CTA_BUTTONS;

export const getCTAStats = () => CTA_STATS;

export const getCTAImage = () => CTA_IMAGE;

export const getPrimaryCTA = () =>
    CTA_BUTTONS.find(
        (button) => button.variant === "primary"
    );

export const getSecondaryCTA = () =>
    CTA_BUTTONS.find(
        (button) => button.variant === "secondary"
    );

/* -------------------------------------------------------------------------- */
/*                           QUICK ACTION CONFIG                              */
/* -------------------------------------------------------------------------- */

export const CTA_ACTION_ICONS = {
    "Order Now": ShoppingBag,
    "Reserve Table": CalendarDays,
};

/* -------------------------------------------------------------------------- */
/*                           FUTURE API PLACEHOLDER                           */
/* -------------------------------------------------------------------------- */

export const fetchCTAData = async () => {
    /**
     * Future:
     *
     * const { data } = await axios.get("/cta");
     * return data;
     */

    return {
        content: CTA_CONTENT,
        buttons: CTA_BUTTONS,
        stats: CTA_STATS,
        image: CTA_IMAGE,
    };
};