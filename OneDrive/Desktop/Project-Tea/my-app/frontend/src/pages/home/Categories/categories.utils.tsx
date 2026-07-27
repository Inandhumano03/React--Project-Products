import {
    ArrowRight,
    CakeSlice,
    Coffee,
    CupSoda,
    Sparkles,
} from "lucide-react";

import { ROUTES } from "../../../components/constants";

import type{
    Category,
    CategoryName,
    CategoriesContent,
    FloatingDecoration,
} from "./categories.types";
import cappucino from '../../../assets/images/Mocha_Hazelnut.jpg'
import masalatea from '../../../assets/images/masala-chai.jpg'
import brownie from '../../../assets/images/redvelvet-pastry.jpg'
/* -------------------------------------------------------------------------- */
/*                              SECTION CONTENT                               */
/* -------------------------------------------------------------------------- */

export const CATEGORIES_CONTENT: CategoriesContent = {
    badge: "Browse Categories",

    title: "Something For\nEvery Taste",

    subtitle:
        "Explore our handcrafted collection of specialty coffees, refreshing teas, and delicious desserts made fresh every day.",

    buttonText: "Explore Full Menu",

    buttonLink: ROUTES.MENU,
};

/* -------------------------------------------------------------------------- */
/*                           CATEGORY COLOR CONFIG                            */
/* -------------------------------------------------------------------------- */

export const CATEGORY_COLORS: Record<
    CategoryName,
    {
        background: string;
        icon: string;
        button: string;
    }
> = {
    Coffee: {
        background: "from-amber-600/20 to-orange-600/10",
        icon: "bg-amber-500/15 text-amber-400",
        button: "text-amber-400",
    },

    Tea: {
        background: "from-green-600/20 to-emerald-600/10",
        icon: "bg-green-500/15 text-green-400",
        button: "text-green-400",
    },

    Dessert: {
        background: "from-pink-600/20 to-rose-600/10",
        icon: "bg-pink-500/15 text-pink-400",
        button: "text-pink-400",
    },
};

/* -------------------------------------------------------------------------- */
/*                               CATEGORY DATA                                */
/* -------------------------------------------------------------------------- */

export const CATEGORY_DATA: Category[] = [
    {
        id: 1,

        name: "Coffee",

        description:
            "Freshly brewed espresso, cappuccino, latte, mocha, and handcrafted signature coffee beverages.",

        image: cappucino ,

        icon: <Coffee size={32} />,

        productCount: 18,

        route: `${ROUTES.MENU}?category=coffee`,

        color: "amber",

        featured: true,

        badge: {
            text: "Most Popular",
            color: "bg-amber-500 text-black",
        },
    },

    {
        id: 2,

        name: "Tea",

        description:
            "Refreshing green tea, black tea, herbal infusions, matcha, and traditional masala chai.",

        image: masalatea,

        icon: <CupSoda size={32} />,

        productCount: 12,

        route: `${ROUTES.MENU}?category=tea`,

        color: "green",

        featured: true,

        badge: {
            text: "Organic",
            color: "bg-green-600 text-black",
        },
    },

    {
        id: 3,

        name: "Dessert",

        description:
            "Freshly baked brownies, cheesecakes, pastries, cookies, and premium handcrafted desserts.",

        image: brownie,

        icon: <CakeSlice size={32} />,

        productCount: 15,

        route: `${ROUTES.MENU}?category=dessert`,

        color: "pink",

        featured: true,

        badge: {
            text: "Fresh Daily",
            color: "bg-rose-600 text-black",
        },
    },
];

/* -------------------------------------------------------------------------- */
/*                              HELPER FUNCTIONS                              */
/* -------------------------------------------------------------------------- */

export const getCategoryColor = (
    category: CategoryName
) => CATEGORY_COLORS[category];

export const getFeaturedCategories = () =>
    CATEGORY_DATA.filter(
        (category) => category.featured
    );

export const getCategoryByName = (
    category: CategoryName
) =>
    CATEGORY_DATA.find(
        (item) => item.name === category
    );

export const getCategoryById = (
    id: number
) =>
    CATEGORY_DATA.find(
        (item) => item.id === id
    );

/* -------------------------------------------------------------------------- */
/*                           FUTURE API PLACEHOLDER                           */
/* -------------------------------------------------------------------------- */

export const getCategories = async () => {
    /**
     * Future:
     *
     * const { data } = await axios.get("/categories");
     * return data;
     */

    return CATEGORY_DATA;
};

/* -------------------------------------------------------------------------- */
/*                         DECORATIVE BACKGROUND ICONS                        */
/* -------------------------------------------------------------------------- */

export const CATEGORY_DECORATIONS: FloatingDecoration[] = [
    {
        id: 1,

        icon: <Sparkles size={28} />,

        className: "top-16 left-10 text-amber-400/20",
    },

    {
        id: 2,

        icon: <Coffee size={24} />,

        className: "bottom-12 right-12 text-amber-500/20",
    },

    {
        id: 3,

        icon: <ArrowRight size={24} />,

        className: "top-1/2 right-8 text-black/10",
    },
];