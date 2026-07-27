/* -------------------------------------------------------------------------- */
/*                                 Product                                    */
/* -------------------------------------------------------------------------- */

export interface Product {
    id: number;

    productName: string;

    description: string;

    price: number;

    discount?: number;

    image: string | null;

    category: string;

    
    rating?: number;

    isAvailable?: boolean;
}

/* -------------------------------------------------------------------------- */
/*                                Categories                                  */
/* -------------------------------------------------------------------------- */

export type Category =
    | "ALL"
    | "COFFEE"
    | "TEA"
    | "DESSERTS";

/* -------------------------------------------------------------------------- */
/*                              Search Filters                                */
/* -------------------------------------------------------------------------- */

export interface MenuFilters {
    search: string;
    category: Category;
}

/* -------------------------------------------------------------------------- */
/*                               Menu Header                                  */
/* -------------------------------------------------------------------------- */

export interface MenuHeaderContent {
    title: string;
    subtitle: string;
}

/* -------------------------------------------------------------------------- */
/*                               Filter Item                                  */
/* -------------------------------------------------------------------------- */

export interface FilterOption {
    label: string;
    value: Category;
}

/* -------------------------------------------------------------------------- */
/*                               Component Props                              */
/* -------------------------------------------------------------------------- */

export interface MenuCardProps {

    product: Product;

    onAddToCart?: (
        product: Product,
    ) => void;

    onClick?: () => void;

}

export interface SearchBarProps {
    value: string;
    onChange: (
        value: string
    ) => void;
    placeholder?:string
}

export interface MenuFiltersProps {
    selected: Category;

    onSelect: (
        category: Category
    ) => void;
}

export interface ProductGridProps {
    products: Product[];
}

export interface MenuHeaderContent {
    title: string;
    subtitle: string;
}