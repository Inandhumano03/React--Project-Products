import type{ ReactNode } from "react";

/* -------------------------------------------------------------------------- */
/*                               Gallery Model                                */
/* -------------------------------------------------------------------------- */

export interface GalleryImage {
    id: number;

    title: string;

    category: GalleryCategory;

    image: GalleryImageSource;

    featured?: boolean;
}

/* -------------------------------------------------------------------------- */
/*                               Image Source                                 */
/* -------------------------------------------------------------------------- */

export interface GalleryImageSource {
    src: string;

    alt: string;
}

/* -------------------------------------------------------------------------- */
/*                             Gallery Categories                             */
/* -------------------------------------------------------------------------- */

export type GalleryCategory =
    | "All"
    | "Coffee"
    | "Tea"
    | "Desserts"
    | "Bakery"
    | "Interior";

/* -------------------------------------------------------------------------- */
/*                              Section Content                               */
/* -------------------------------------------------------------------------- */

export interface GalleryContent {
    badge: string;

    title: string;

    subtitle: string;
}

/* -------------------------------------------------------------------------- */
/*                           Component Properties                             */
/* -------------------------------------------------------------------------- */

export interface GalleryProps {
    images?: GalleryImage[];
}

export interface GalleryGridProps {
    images: GalleryImage[];
}

export interface GalleryImageProps {
    image: GalleryImage;
}

export interface GalleryOverlayProps {
    title: string;

    category: GalleryCategory;
}

/* -------------------------------------------------------------------------- */
/*                              Filter Component                              */
/* -------------------------------------------------------------------------- */

export interface GalleryFilterProps {
    categories: GalleryCategory[];

    selectedCategory: GalleryCategory;

    onCategoryChange: (category: GalleryCategory) => void;
}

/* -------------------------------------------------------------------------- */
/*                             Lightbox Component                             */
/* -------------------------------------------------------------------------- */

export interface GalleryLightboxProps {
    image: GalleryImage | null;

    isOpen: boolean;

    onClose: () => void;

    onPrevious?: () => void;

    onNext?: () => void;
}

/* -------------------------------------------------------------------------- */
/*                         Decorative Background Icons                        */
/* -------------------------------------------------------------------------- */

export interface FloatingDecoration {
    id: number;

    icon: ReactNode;

    className?: string;
}