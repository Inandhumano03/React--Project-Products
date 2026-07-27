import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import Container from "../../../components/common/Container";
import SectionTitle from "../../../components/common/SectionTitle";
import Button from "../../../components/common/Button";
import ProductCard from "./ProductCard";

import {
    FEATURED_PRODUCTS_CONTENT,
} from "./featured-products.utils";

import {
    getProducts,
} from "../../../services/product.service";

import type {
    Product,
} from "../../../types/product.types";

const FeaturedProducts = () => {

    const [products, setProducts] =
        useState<Product[]>([]);

    const [loading, setLoading] =
        useState(true);
    
    /* -------------------------------------------------------------------------- */
    /*                             Load Products                                  */
    /* -------------------------------------------------------------------------- */

    useEffect(() => {

        const fetchProducts = async () => {

            try {

                const data =
                    await getProducts();

                /**
                 * Show only first 4 products.
                 * Later you can replace this with:
                 *
                 * data.filter(product => product.featured)
                 */

                setProducts(
                    data.slice(0, 4),
                );

            } catch (error) {

                console.error(
                    "Failed to load featured products",
                    error,
                );

            } finally {

                setLoading(false);

            }

        };

        fetchProducts();

    }, []);

    /* -------------------------------------------------------------------------- */

    if (loading) {

        return (
            <section className="py-24">
                <Container>

                    <SectionTitle
                        badge={FEATURED_PRODUCTS_CONTENT.badge}
                        title={FEATURED_PRODUCTS_CONTENT.title}
                        subtitle={FEATURED_PRODUCTS_CONTENT.subtitle}
                    />

                    <div className="mt-16 flex justify-center">
                        <div className="h-12 w-12 animate-spin rounded-full border-4 border-amber-500 border-t-transparent" />
                    </div>

                </Container>
            </section>
        );

    }

    return (

        <section
            id="featured-products"
            className="
                relative
                overflow-hidden
                py-24
            "
        >

            <Container>

                <SectionTitle
                    badge={FEATURED_PRODUCTS_CONTENT.badge}
                    title={FEATURED_PRODUCTS_CONTENT.title}
                    subtitle={FEATURED_PRODUCTS_CONTENT.subtitle}
                />

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="
                        mt-16
                        grid
                        gap-8
                        sm:grid-cols-2
                        lg:grid-cols-3
                        xl:grid-cols-4
                    "
                >

                    {products.map((product) => (

                        <ProductCard
                            key={product.id}
                            product={product}
                        />

                    ))}

                </motion.div>

                <motion.div
                    initial={{
                        opacity: 0,
                        y: 20,
                    }}
                    whileInView={{
                        opacity: 1,
                        y: 0,
                    }}
                    viewport={{
                        once: true,
                    }}
                    transition={{
                        delay: 0.2,
                        duration: 0.5,
                    }}
                    className="
                        mt-16
                        flex
                        justify-center
                    "
                >

                    <Link to="/menu">

                        <Button
                            size="lg"
                            variant="primary"
                            rightIcon={
                                <ArrowRight size={18} />
                            }
                        >
                            {FEATURED_PRODUCTS_CONTENT.buttonText}
                        </Button>

                    </Link>

                </motion.div>

            </Container>

        </section>

    );

};

export default FeaturedProducts;