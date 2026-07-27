import { Camera, Coffee } from "lucide-react";

import type{
    FloatingDecoration,
    GalleryCategory,
    GalleryContent,
    GalleryImage,
} from "./gallery.types";

/* -------------------------------------------------------------------------- */
/*                              SECTION CONTENT                               */
/* -------------------------------------------------------------------------- */

export const GALLERY_CONTENT: GalleryContent = {
    badge: "Gallery",

    title: "A Glimpse Into\nOur Coffee Experience",

    subtitle:
        "Discover handcrafted beverages, delicious desserts, and the warm atmosphere that makes every visit memorable.",
};

/* -------------------------------------------------------------------------- */
/*                             GALLERY CATEGORIES                             */
/* -------------------------------------------------------------------------- */

export const GALLERY_CATEGORIES: GalleryCategory[] = [
    "All",
    "Coffee",
    "Tea",
    "Desserts",
    "Bakery",
    "Interior",
];

/* -------------------------------------------------------------------------- */
/*                               GALLERY DATA                                 */
/* -------------------------------------------------------------------------- */

export const GALLERY_IMAGES: GalleryImage[] = [
    {
        id: 1,
        title: "Signature Cappuccino",
        category: "Coffee",
        image: {
            src: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=900&q=80",
            alt: "Signature Cappuccino",
        },
        featured: true,
    },
    {
        id: 2,
        title: "Fresh Croissant",
        category: "Bakery",
        image: {
            src: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=900&q=80",
            alt: "Fresh Croissant",
        },
        featured: true,
    },
    {
        id: 3,
        title: "Blueberry Cheesecake",
        category: "Desserts",
        image: {
            src: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=900&q=80",
            alt: "Blueberry Cheesecake",
        },
        featured: true,
    },
    {
        id: 4,
        title: "Premium Green Tea",
        category: "Tea",
        image: {
            src: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=900&q=80",
            alt: "Premium Green Tea",
        },
        featured: false,
    },
    {
        id: 5,
        title: "Cozy Café Interior",
        category: "Interior",
        image: {
            src: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=900&q=80",
            alt: "Cozy Café Interior",
        },
        featured: true,
    },
    {
        id: 6,
        title: "Latte Art",
        category: "Coffee",
        image: {
            src: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=900&q=80",
            alt: "Latte Art",
        },
        featured: false,
    },
];

/* -------------------------------------------------------------------------- */
/*                         DECORATIVE BACKGROUND ICONS                        */
/* -------------------------------------------------------------------------- */

export const GALLERY_DECORATIONS: FloatingDecoration[] = [
    {
        id: 1,
        icon: <Coffee size={36} />,
        className: "top-12 left-10 text-amber-400/15",
    },
    {
        id: 2,
        icon: <Camera size={32} />,
        className: "bottom-10 right-12 text-amber-300/15",
    },
];

/* -------------------------------------------------------------------------- */
/*                              HELPER FUNCTIONS                              */
/* -------------------------------------------------------------------------- */

export const getGalleryImages = () => GALLERY_IMAGES;

export const getFeaturedGalleryImages = () =>
    GALLERY_IMAGES.filter((image) => image.featured);

export const getGalleryImageById = (id: number) =>
    GALLERY_IMAGES.find((image) => image.id === id);

export const getGalleryImagesByCategory = (
    category: GalleryCategory
) => {
    if (category === "All") {
        return GALLERY_IMAGES;
    }

    return GALLERY_IMAGES.filter(
        (image) => image.category === category
    );
};

/* -------------------------------------------------------------------------- */
/*                           FUTURE API PLACEHOLDER                           */
/* -------------------------------------------------------------------------- */

export const fetchGalleryImages = async () => {
    /**
     * Future:
     *
     * const { data } = await axios.get("/gallery");
     * return data;
     */

    return GALLERY_IMAGES;
};