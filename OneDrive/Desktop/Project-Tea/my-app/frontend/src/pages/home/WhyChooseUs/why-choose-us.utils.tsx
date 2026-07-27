import {
    Award,
    Coffee,
    Leaf,
    ShieldCheck,
    Sparkles,
    Users,
} from "lucide-react";

import type{
    Feature,
    FeatureStat,
    FloatingDecoration,
    WhyChooseUsContent,
} from "./why-choose-us.types";

/* -------------------------------------------------------------------------- */
/*                              SECTION CONTENT                               */
/* -------------------------------------------------------------------------- */

export const WHY_CHOOSE_US_CONTENT: WhyChooseUsContent = {
    badge: "Why Choose Us",

    title: "Crafted With Passion,\nServed With Excellence",

    subtitle:
        "Every cup and every dessert is prepared using premium ingredients, expert craftsmanship, and a commitment to delivering an unforgettable café experience.",
};

/* -------------------------------------------------------------------------- */
/*                           FEATURE COLOR CONFIG                             */
/* -------------------------------------------------------------------------- */

export const FEATURE_COLORS = {
    amber: {
        background: "from-amber-500/20 to-orange-500/10",
        icon: "bg-amber-500/15 text-amber-400",
    },

    green: {
        background: "from-green-500/20 to-emerald-500/10",
        icon: "bg-green-500/15 text-green-400",
    },

    blue: {
        background: "from-sky-500/20 to-cyan-500/10",
        icon: "bg-sky-500/15 text-sky-400",
    },

    rose: {
        background: "from-rose-500/20 to-pink-500/10",
        icon: "bg-rose-500/15 text-rose-400",
    },
} as const;

/* -------------------------------------------------------------------------- */
/*                                  FEATURES                                  */
/* -------------------------------------------------------------------------- */

export const FEATURES: Feature[] = [
    {
        id: 1,

        title: "Premium Coffee Beans",

        description:
            "We carefully source specialty-grade beans from trusted farms to ensure every cup delivers exceptional flavor.",

        icon: <Coffee size={30} />,

        color: "amber",

        featured: true,
    },

    {
        id: 2,

        title: "Fresh Ingredients",

        description:
            "Every beverage and dessert is crafted daily using fresh, high-quality ingredients with no compromises.",

        icon: <Leaf size={30} />,

        color: "green",

        featured: true,
    },

    {
        id: 3,

        title: "Exceptional Quality",

        description:
            "From preparation to presentation, we maintain the highest standards to provide a premium café experience.",

        icon: <Award size={30} />,

        color: "blue",

        featured: true,
    },

    {
        id: 4,

        title: "Trusted by Thousands",

        description:
            "Loved by customers for our consistent quality, warm hospitality, and handcrafted beverages.",

        icon: <Users size={30} />,

        color: "rose",

        featured: true,
    },
];

/* -------------------------------------------------------------------------- */
/*                                   STATS                                    */
/* -------------------------------------------------------------------------- */

export const FEATURE_STATS: FeatureStat[] = [
    {
        id: 1,

        value: "15+",

        label: "Years Experience",
    },

    {
        id: 2,

        value: "10K+",

        label: "Happy Customers",
    },

    {
        id: 3,

        value: "50+",

        label: "Premium Products",
    },

    {
        id: 4,

        value: "24/7",

        label: "Fresh Everyday",
    },
];

/* -------------------------------------------------------------------------- */
/*                              HELPER FUNCTIONS                              */
/* -------------------------------------------------------------------------- */

export const getFeatureColor = (
    color: keyof typeof FEATURE_COLORS
) => FEATURE_COLORS[color];

export const getFeaturedFeatures = () =>
    FEATURES.filter(
        (feature) => feature.featured
    );

export const getFeatureById = (
    id: number
) =>
    FEATURES.find(
        (feature) => feature.id === id
    );

/* -------------------------------------------------------------------------- */
/*                           FUTURE API PLACEHOLDER                           */
/* -------------------------------------------------------------------------- */

export const getFeatures = async () => {
    /**
     * Future:
     *
     * const { data } = await axios.get("/features");
     * return data;
     */

    return FEATURES;
};

export const getFeatureStats = async () => {
    /**
     * Future:
     *
     * const { data } = await axios.get("/statistics");
     * return data;
     */

    return FEATURE_STATS;
};

/* -------------------------------------------------------------------------- */
/*                         DECORATIVE BACKGROUND ICONS                        */
/* -------------------------------------------------------------------------- */

export const FEATURE_DECORATIONS: FloatingDecoration[] = [
    {
        id: 1,

        icon: <Sparkles size={28} />,

        className: "top-10 left-10 text-amber-400/20",
    },

    {
        id: 2,

        icon: <Coffee size={24} />,

        className: "bottom-16 right-12 text-amber-500/20",
    },

    {
        id: 3,

        icon: <ShieldCheck size={28} />,

        className: "top-1/2 right-16 text-sky-400/20",
    },
];