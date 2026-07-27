import type{
    FilterOption,
    MenuHeaderContent,
} from "./menu.types";

/* -------------------------------------------------------------------------- */
/*                              Header Content                                */
/* -------------------------------------------------------------------------- */

export const MENU_HEADER: MenuHeaderContent = {
    title: "Explore Our Menu",

    subtitle:
        "Freshly brewed coffee, premium teas and handcrafted desserts made with love.",
};

/* -------------------------------------------------------------------------- */
/*                               Categories                                   */
/* -------------------------------------------------------------------------- */

export const MENU_FILTERS: FilterOption[] = [
    {
        label: "All",
        value: "ALL",
    },

    {
        label: "Coffee",
        value: "COFFEE",
    },

    {
        label: "Tea",
        value: "TEA",
    },

    {
        label: "Desserts",
        value: "DESSERTS",
    },
];

/* -------------------------------------------------------------------------- */
/*                              Pagination                                    */
/* -------------------------------------------------------------------------- */

export const PRODUCTS_PER_PAGE = 24;

/* -------------------------------------------------------------------------- */
/*                               Debounce                                     */
/* -------------------------------------------------------------------------- */

export const SEARCH_DELAY = 500;