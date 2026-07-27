import { motion } from "framer-motion";
import { Coffee } from "lucide-react";

import MenuCard from "../../Menu/components/MenuCard";

import type {
    RelatedProductsProps,
} from "../product-details.types";

const containerVariants = {
    hidden: {},

    visible: {
        transition: {
            staggerChildren: 0.08,
        },
    },
};

const itemVariants = {
    hidden: {
        opacity: 0,
        y: 20,
    },

    visible: {
        opacity: 1,
        y: 0,
    },
};

const RelatedProducts = ({
    products,
    title = "You May Also Like",
    onProductClick,
}: RelatedProductsProps) => {
    if (!products.length) {
        return null;
    }

    return (
        <section className="space-y-8">

            {/* Header */}

            <div className="flex items-center gap-3">

                <Coffee
                    className="text-amber-500"
                    size={28}
                />

                <div>
                    <h2
                        className="
                            text-3xl
                            font-bold
                            text-white
                        "
                    >
                        {title}
                    </h2>

                    <p
                        className="
                            mt-1
                            text-neutral-400
                        "
                    >
                        Discover more handcrafted
                        drinks you'll love.
                    </p>
                </div>
            </div>

            {/* Desktop Grid */}

            <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{
                    once: true,
                    amount: 0.2,
                }}
                className="
                    hidden
                    gap-6
                    md:grid
                    md:grid-cols-2
                    xl:grid-cols-4
                "
            >
                {products.map((product) => (
                    <motion.div
                        key={product.id}
                        variants={itemVariants}
                    >
                        <MenuCard
                            product={product}
                            onClick={() => onProductClick?.(product)}
                        />
                    </motion.div>
                ))}
            </motion.div>

            {/* Mobile Carousel */}

            <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{
                    once: true,
                    amount: 0.2,
                }}
                className="
                    flex
                    gap-5
                    overflow-x-auto
                    pb-3
                    md:hidden
                    snap-x
                    snap-mandatory
                    scrollbar-hide
                "
            >
                {products.map((product) => (
                    <motion.div
                        key={product.id}
                        variants={itemVariants}
                        className="
                            w-[280px]
                            shrink-0
                            snap-start
                        "
                    >
                        <MenuCard
                            product={product}
                            onClick={() =>
                                onProductClick?.(
                                    product
                                )
                            }
                        />
                    </motion.div>
                ))}
            </motion.div>

        </section>
    );
};

export default RelatedProducts;