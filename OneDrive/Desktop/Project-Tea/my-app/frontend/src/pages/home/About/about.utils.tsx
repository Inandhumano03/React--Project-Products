import {
    Award,
    CheckCircle2,
    Coffee,
    Leaf,
    Sparkles,
} from "lucide-react";

import { ROUTES } from "../../../components/constants";

import type{
    AboutContent,
    AboutExperience,
    AboutHighlight,
    FloatingDecoration,
} from "./about.types";

/* -------------------------------------------------------------------------- */
/*                               SECTION CONTENT                              */
/* -------------------------------------------------------------------------- */

export const ABOUT_CONTENT: AboutContent = {
    badge: "About Us",

    title: "More Than Coffee,\nIt's An Experience",

    subtitle:
        "We believe every cup tells a story. From carefully sourced beans to handcrafted beverages and freshly baked desserts, every detail is designed to create memorable moments for our guests.",

    buttonText: "Explore Our Menu",

    buttonLink: ROUTES.MENU,
};

/* -------------------------------------------------------------------------- */
/*                            EXPERIENCE BADGE                                */
/* -------------------------------------------------------------------------- */

export const ABOUT_EXPERIENCE: AboutExperience = {
    years: "15+",

    label: "Years of Excellence",
};

/* -------------------------------------------------------------------------- */
/*                               ABOUT IMAGE                                  */
/* -------------------------------------------------------------------------- */

export const ABOUT_IMAGE = {
  src: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=900&q=80",
  alt: "Freshly brewed coffee on a wooden table",
};
/* -------------------------------------------------------------------------- */
/*                              ABOUT HIGHLIGHTS                              */
/* -------------------------------------------------------------------------- */

export const ABOUT_HIGHLIGHTS: AboutHighlight[] = [
    {
        id: 1,

        title: "Premium Coffee Beans",

        icon: <Coffee size={20} />,
    },

    {
        id: 2,

        title: "Fresh & Organic Ingredients",

        icon: <Leaf size={20} />,
    },

    {
        id: 3,

        title: "Award Winning Baristas",

        icon: <Award size={20} />,
    },

    {
        id: 4,

        title: "Exceptional Customer Experience",

        icon: <CheckCircle2 size={20} />,
    },
];

/* -------------------------------------------------------------------------- */
/*                          DECORATIVE BACKGROUND                             */
/* -------------------------------------------------------------------------- */

export const ABOUT_DECORATIONS: FloatingDecoration[] = [
    {
        id: 1,

        icon: <Sparkles size={28} />,

        className: "top-12 left-12 text-amber-400/20",
    },

    {
        id: 2,

        icon: <Coffee size={24} />,

        className: "bottom-16 right-10 text-amber-500/20",
    },
];

/* -------------------------------------------------------------------------- */
/*                              HELPER FUNCTIONS                              */
/* -------------------------------------------------------------------------- */

export const getAboutHighlights = () => ABOUT_HIGHLIGHTS;

export const getAboutExperience = () => ABOUT_EXPERIENCE;

export const getAboutContent = () => ABOUT_CONTENT;

export const getAboutImage = () => ABOUT_IMAGE;

/* -------------------------------------------------------------------------- */
/*                           FUTURE API PLACEHOLDER                           */
/* -------------------------------------------------------------------------- */

export const getAboutData = async () => {
    /**
     * Future:
     *
     * const { data } = await axios.get("/about");
     * return data;
     */

    return {
        content: ABOUT_CONTENT,
        experience: ABOUT_EXPERIENCE,
        image: ABOUT_IMAGE,
        highlights: ABOUT_HIGHLIGHTS,
    };
};