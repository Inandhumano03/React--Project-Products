import { motion } from "framer-motion";
import Card from "../../../components/common/Card";

import ProductActions from "./ProductActions";
import ProductPrice from "./ProductPrice";
import ProductRating from "./ProductRating";
import { getImageView } from "../../../services/appwrite/image.service";
import { useCart } from "../../../features/Cart/hooks/useCart";

import type { ProductCardProps } from "./featured-products.types";

import { getCategoryConfig } from "./featured-products.utils";

const ProductCard = ({
    product,
}: ProductCardProps) => {

    const { addProductToCart } = useCart();

    /* -------------------------------------------------------- */
    /* Normalize category from backend                          */
    /* -------------------------------------------------------- */

    const normalizedCategory =
        product.category?.toUpperCase() === "COFFEE"
            ? "Coffee"
            : product.category?.toUpperCase() === "TEA"
                ? "Tea"
                : "Dessert";

    const category =
        getCategoryConfig(normalizedCategory);

    /* -------------------------------------------------------- */

    const salePrice =
        product.discount && product.discount > 0
            ? Number(product.price) -
            (Number(product.price) *
                Number(product.discount)) /
            100
            : undefined;

    const imageUrl =
        product.image
            ? getImageView(product.image).toString()
            : "/images/product-placeholder.png";

    return (
        <motion.div
            whileHover={{ y: -8 }}
            transition={{ duration: 0.3 }}
            className="h-full"
        >
            <Card
                className="
                    group
                    flex
                    h-[560px]
                    flex-col
                    overflow-hidden
                    rounded-3xl
                    border
                    border-white/10
                    bg-white/5
                    backdrop-blur-xl
                    transition-all
                    duration-300
                    hover:border-amber-400/30
                    hover:shadow-2xl
                    hover:shadow-amber-500/10
                "
            >
                {/* IMAGE */}

                <div
                    className="
                        relative
                        h-64
                        overflow-hidden
                    "
                >
                    <img
                        src={imageUrl}
                        alt={product.productName}
                        className="h-full w-full object-cover"
                        onError={(e) => {
                            e.currentTarget.src =
                                "/images/product-placeholder.png";
                        }}
                    />

                    <div
                        className="
                            absolute
                            inset-0
                            bg-gradient-to-t
                            from-black/60
                            via-black/10
                            to-transparent
                        "
                    />

                    {/* CATEGORY */}

                    <div
                        className={`
                            absolute
                            bottom-4
                            left-4
                            inline-flex
                            items-center
                            gap-2
                            rounded-full
                            px-3
                            py-1.5
                            text-xs
                            font-medium
                            backdrop-blur-xl
                            ${category.color}
                        `}
                    >
                        {category.icon}

                        <span>
                            {normalizedCategory}
                        </span>
                    </div>
                </div>

                {/* CONTENT */}

                <div
                    className="
                        flex
                        flex-1
                        flex-col
                        p-5
                    "
                >
                    <h3
                        className="
                            line-clamp-2
                            text-xl
                            font-bold
                            text-black
                        "
                    >
                        {product.productName}
                    </h3>

                    <p
                        className="
                            mt-3
                            line-clamp-2
                            text-sm
                            leading-6
                            text-zinc-400
                        "
                    >
                        {product.description}
                    </p>

                    <div className="mt-4">
                        <ProductRating
                            rating={
                                product.rating ?? 4.8
                            }
                            reviews={120}
                        />
                    </div>

                    <div className="mt-4">
                        <ProductPrice
                            price={Number(product.price)}
                            salePrice={salePrice}
                        />
                    </div>

                    <div className="mt-auto pt-5">
                        <ProductActions
                            onAddToCart={() =>
                                addProductToCart(product)
                            }
                        />
                    </div>
                </div>
            </Card>
        </motion.div>
    );
};

export default ProductCard;