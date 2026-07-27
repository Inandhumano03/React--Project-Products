import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
    ArrowLeft,
    ShoppingCart,
} from "lucide-react";
import MenuHeader from "./components/MenuHeader";
import SearchBar from "./components/SearchBar";
import MenuFilters from "./components/MenuFilters";
import ProductGrid from "./components/ProductGrid";
import EmptyState from "./components/EmptyState";
import Pagination from "./components/Pagination";
import { useCart } from "../../features/Cart/hooks/useCart";
import {
    MENU_HEADER,
    PRODUCTS_PER_PAGE,
} from "./menu.utils";
import { useNavigate } from "react-router-dom";

import type {
    Category,
} from "./menu.types";
import type {
    Product,
} from "../../../src/types/product.types";
import {
    getProducts,
} from "../../services/product.service";

import useDebounce from "../../hooks/useDebounce";

const Menu = () => {
    /* -------------------------------------------------------------------------- */
    /*                                   State                                    */
    /* -------------------------------------------------------------------------- */
    const {
        addProductToCart,
    } = useCart();

    const navigate = useNavigate();
    const [products, setProducts] = useState<Product[]>([]);

    const [loading, setLoading] =
        useState(true);

    const [error, setError] =
        useState("");

    const [search, setSearch] =
        useState("");

    const [category, setCategory] =
        useState<Category>("ALL");

    const [currentPage, setCurrentPage] =
        useState(1);

    const debouncedSearch =
        useDebounce(search, 500);



    /* -------------------------------------------------------------------------- */
    /*                               Load Products                                */
    /* -------------------------------------------------------------------------- */

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true);

                const data =
                    await getProducts();

                setProducts(data);
            } catch (err) {
                console.error(err);

                setError(
                    "Unable to load products."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    /* -------------------------------------------------------------------------- */
    /*                              Reset Pagination                              */
    /* -------------------------------------------------------------------------- */

    useEffect(() => {
        setCurrentPage(1);
    }, [debouncedSearch, category]);

    /* -------------------------------------------------------------------------- */
    /*                             Filter Products                                */
    /* -------------------------------------------------------------------------- */

    const filteredProducts =
        useMemo(() => {
            return products.filter(
                (product) => {
                    const matchesSearch =
                        product.productName
                            .toLowerCase()
                            .includes(
                                debouncedSearch.toLowerCase()
                            );

                    const matchesCategory =
                        category === "ALL" ||
                        product.category.toUpperCase() ===
                        category;

                    return (
                        matchesSearch &&
                        matchesCategory
                    );
                }
            );
        }, [
            products,
            debouncedSearch,
            category,
        ]);

    /* -------------------------------------------------------------------------- */
    /*                                Pagination                                  */
    /* -------------------------------------------------------------------------- */

    const totalPages =
        Math.ceil(
            filteredProducts.length /
            PRODUCTS_PER_PAGE
        );

    const start =
        (currentPage - 1) *
        PRODUCTS_PER_PAGE;

    const end =
        start +
        PRODUCTS_PER_PAGE;

    const visibleProducts =
        filteredProducts.slice(
            start,
            end
        );

    /* -------------------------------------------------------------------------- */
    /*                               Add To Cart                                  */
    /* -------------------------------------------------------------------------- */

    const handleAddToCart = async (
        product: Product,
    ) => {

        try {

            await addProductToCart(product);

            navigate("/cart");

        } catch (error) {

            console.error(error);

        }

    };

    /* -------------------------------------------------------------------------- */
    /*                                   Loading                                  */
    /* -------------------------------------------------------------------------- */

    if (loading) {
        return (
            <div className="flex min-h-[70vh] items-center justify-center">
                <div className="h-12 w-12 animate-spin rounded-full border-4 border-amber-500 border-t-transparent" />
            </div>
        );
    }

    /* -------------------------------------------------------------------------- */
    /*                                    Error                                   */
    /* -------------------------------------------------------------------------- */

    if (error) {
        return (
            <div className="py-20 text-center">
                <h2 className="text-2xl font-bold text-red-500">
                    {error}
                </h2>
            </div>
        );
    }

    /* -------------------------------------------------------------------------- */
    /*                                   Render                                   */
    /* -------------------------------------------------------------------------- */

    return (
        <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45 }}
            className="
            relative
            min-h-screen
            overflow-hidden
            bg-[#0F0C0A]
        "
        >
            {/* Background Glow */}

            <div
                className="
                absolute
                -left-40
                -top-32
                h-[420px]
                w-[420px]
                rounded-full
                bg-amber-500/10
                blur-[140px]
            "
            />

            <div
                className="
                absolute
                right-0
                top-1/3
                h-[340px]
                w-[340px]
                rounded-full
                bg-orange-500/10
                blur-[140px]
            "
            />

            <div
                className="
                absolute
                bottom-0
                left-1/2
                h-[280px]
                w-[280px]
                -translate-x-1/2
                rounded-full
                bg-amber-400/5
                blur-[120px]
            "
            />

            {/* Noise Overlay */}

            <div
                className="
                absolute
                inset-0
                opacity-[0.03]
                bg-[radial-gradient(circle_at_top,white,transparent_70%)]
                pointer-events-none
            "
            />

            {/* Main Content */}

            <div
                className="
        relative
        z-10
        w-full
        px-8
        py-10
        space-y-8
    "
            >
                {/* Hero */}

                <div
                    className="
                    rounded-[32px]
                    border
                    border-white/10
                    bg-white/5
                    p-8
                    backdrop-blur-2xl
                    shadow-[0_20px_60px_rgba(0,0,0,0.35)]
                "
                >
                    {/* Back Button */}

                    <div className="flex items-center justify-between">

                        {/* Back Button */}

                        <button
                            onClick={() => navigate("/")}
                            className="
            inline-flex
            items-center
            gap-2
            rounded-full
            border
            border-white/10
            bg-white/5
            px-5
            py-3
            text-sm
            font-medium
            text-white
            backdrop-blur-xl
            transition-all
            duration-300
            hover:-translate-y-0.5
            hover:border-amber-500/40
            hover:bg-amber-500/10
            hover:text-amber-400
        "
                        >
                            <ArrowLeft size={18} />
                            Back to Home
                        </button>

                        {/* Cart Button */}

                        <button
                            onClick={() => navigate("/cart")}
                            className="
            inline-flex
            items-center
            gap-2
            rounded-full
            border
            border-amber-500/30
            bg-amber-500/10
            px-5
            py-3
            text-sm
            font-semibold
            text-amber-400
            backdrop-blur-xl
            transition-all
            duration-300
            hover:-translate-y-0.5
            hover:bg-amber-500
            hover:text-black
            hover:shadow-lg
            hover:shadow-amber-500/30
        "
                        >
                            <ShoppingCart size={18} />
                            Cart
                        </button>

                    </div>
                    <MenuHeader
                        content={MENU_HEADER}
                    />
                </div>

                {/* Search */}

                <div
                    className="
                    rounded-[28px]
                    border
                    border-white/10
                    bg-white/5
                    p-6
                    backdrop-blur-xl
                "
                >
                    <SearchBar
                        value={search}
                        onChange={setSearch}
                    />
                </div>

                {/* Filters */}

                <div
                    className="
                    rounded-[28px]
                    border
                    border-white/10
                    bg-white/5
                    p-6
                    backdrop-blur-xl
                "
                >
                    <section id="menu-filters">
                        <MenuFilters
                            selected={category}
                            onSelect={setCategory}
                        />
                    </section>
                </div>

                {/* Products */}

                {visibleProducts.length > 0 ? (
                    <>
                        <ProductGrid
                            products={visibleProducts}
                            onAddToCart={handleAddToCart}
                        />

                        <div className="pt-8">
                            <Pagination
                                currentPage={currentPage}
                                totalPages={totalPages}
                                onPageChange={setCurrentPage}
                            />
                        </div>
                    </>
                ) : (
                    <EmptyState />
                )}
            </div>
        </motion.section>
    );
};

export default Menu;