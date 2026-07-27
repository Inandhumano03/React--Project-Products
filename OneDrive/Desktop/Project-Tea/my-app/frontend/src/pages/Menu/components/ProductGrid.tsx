import { motion } from "framer-motion";

import MenuCard from "./MenuCard";
import EmptyState from "./EmptyState";

import type {
    Product,
    ProductGridProps,
} from "../menu.types";

interface Props extends ProductGridProps {
    onAddToCart?: (
        product: Product
    ) => void;
}

const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.08,
            delayChildren: 0.1,
        },
    },
};

const itemVariants = {
    hidden: {
        opacity: 0,
        y: 40,
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.45,
        },
    },
};

const ProductGrid = ({
    products,
    onAddToCart,
}: Props) => {

    if (products.length === 0) {
        return (
            <EmptyState
                onReset={() => {
                    // Reset search/filter state in Menu.tsx
                }}
            />
        );
    }

    return (
        <motion.div
            layout
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="
                grid
                grid-cols-1
                gap-8

                sm:grid-cols-2

                lg:grid-cols-3

                2xl:grid-cols-4
            "
        >
            {products.map((product) => (
                <motion.div
                    key={product.id}
                    layout
                    variants={itemVariants}
                >
                    <MenuCard
                        product={product}
                        onAddToCart={onAddToCart}
                    />
                </motion.div>
            ))}
        </motion.div>
    );
};

export default ProductGrid;