import {
    Coffee,
    Leaf,
    Star,
} from "lucide-react";

import { ROUTES } from "../../../components/constants";
import HeroImage from "../../../assets/images/Tea-Hero.jpg";

import type {
    FloatingBadge,
    HeroButton,
    HeroStat,
} from "./hero.types";

/* ======================================================
                    HERO CONTENT
====================================================== */

export const HERO_CONTENT = {
    badge: "Premium Coffee Since 1998",

    title: "Crafted Coffee\nBrewed To Perfection",

    subtitle: "Experience Every Sip",

    description:
        "Experience handcrafted coffee, premium teas and delightful desserts prepared from ethically sourced beans, expertly roasted to create unforgettable moments in every cup.",

    image: HeroImage,
};

/* ======================================================
                    HERO BUTTONS
====================================================== */

export const HERO_BUTTONS: HeroButton[] = [
    {
        text: "Explore Menu",
        href: ROUTES.MENU,
        variant: "primary",
    },
    {
        text: "Learn More",
        href: "#about",
        variant: "secondary",
    },
];

/* ======================================================
                    HERO STATS
====================================================== */

export const HERO_STATS: HeroStat[] = [
    {
        id: 1,
        value: "10K+",
        label: "Happy Customers",
    },
    {
        id: 2,
        value: "4.9★",
        label: "Customer Rating",
    },
    {
        id: 3,
        value: "50+",
        label: "Premium Drinks",
    },
];

/* ======================================================
                FLOATING BADGES
====================================================== */

export const FLOATING_BADGES: FloatingBadge[] = [
    {
        id: 1,
        title: "Fresh Beans",
        icon: <Coffee size={20} />,
        className: `
            top-10
            -left-14
            lg:-left-16
        `,
    },

    {
        id: 2,
        title: "Organic",
        icon: <Leaf size={20} />,
        className: `
            bottom-12
            -right-12
            lg:-right-14
        `,
    },

    {
        id: 3,
        title: "4.9 Rating",
        icon: <Star size={20} />,
        className: `
            top-1/2
            -right-16
            -translate-y-1/2
        `,
    },
];