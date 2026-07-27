import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import ProductGallery from "./components/ProductGallery";
import ProductInfo from "./components/ProductInfo";
import ProductPrice from "./components/ProductPrice";
import QuantitySelector from "./components/QuantitySelector";
import AddToCartSection from "./components/AddToCartSection";
import ProductTabs from "./components/ProductTabs";
import RelatedProducts from "./components/RelatedProducts";
import { getImageView } from "../../services/appwrite/image.service";
import {
    getProductById,
    getProducts,
} from "../../services/product.service";

import {
    DEFAULT_QUANTITY,
    increaseQuantity,
    decreaseQuantity,
} from "./product-details.utils";

import type { Product } from "../../types/product.types";

const ProductDetails = () => {
    const { id } = useParams();

    const navigate = useNavigate();

    const [product, setProduct] =
        useState<Product | null>(null);

    const [products, setProducts] =
        useState<Product[]>([]);

    const [loading, setLoading] =
        useState(true);

    const [quantity, setQuantity] =
        useState(DEFAULT_QUANTITY);

    useEffect(() => {
        const loadData = async () => {
            try {
                setLoading(true);

                const [productRes, productsRes] =
                    await Promise.all([
                        getProductById(Number(id)),
                        getProducts(),
                    ]);

                setProduct(productRes);

                setProducts(productsRes);
            } finally {
                setLoading(false);
            }
        };

        loadData();
    }, [id]);

    const relatedProducts =
        useMemo(() => {
            if (!product) return [];

            return products
                .filter(
                    (item) =>
                        item.category ===
                        product.category &&
                        item.id !== product.id
                )
                .slice(0, 4);
        }, [products, product]);

    if (loading) {
        return (
            <div className="py-32 text-center">
                Loading...
            </div>
        );
    }

    if (!product) {
        return (
            <div className="py-32 text-center">
                Product not found
            </div>
        );
    }

    const inStock =
        (product.stock ?? 0) > 0;

    const handleAddToCart = () => {
        console.log(
            "Add to Cart",
            product.id,
            quantity
        );
    };

    const handleBuyNow = () => {
        console.log(
            "Buy Now",
            product.id,
            quantity
        );
    };

    const handleWishlist = () => {
        console.log(
            "Wishlist",
            product.id
        );
    };

    return (
        <div className="mx-auto max-w-7xl space-y-20 px-4 py-10 lg:px-8">

            {/* Hero */}

            <section className="grid gap-12 lg:grid-cols-2">

                <ProductGallery
                    images={[
                        ...(product.image
                            ? [getImageView(product.image).toString()]
                            : ["/images/product-placeholder.png"]),
                        ...(product.gallery ?? []),
                    ]}
                />

                <div className="space-y-8">

                    <ProductInfo
                        product={product}
                    />

                    <ProductPrice
                        price={product.price}
                        discount={
                            product.discount
                        }
                    />

                    <QuantitySelector
                        quantity={quantity}
                        onIncrease={() =>
                            setQuantity(
                                increaseQuantity(
                                    quantity
                                )
                            )
                        }
                        onDecrease={() =>
                            setQuantity(
                                decreaseQuantity(
                                    quantity
                                )
                            )
                        }
                    />

                    <AddToCartSection
                        quantity={quantity}
                        inStock={inStock}
                        onAddToCart={
                            handleAddToCart
                        }
                        onBuyNow={
                            handleBuyNow
                        }
                        onWishlist={
                            handleWishlist
                        }
                    />

                </div>

            </section>

            {/* Tabs */}

            <ProductTabs
                product={product}
            />

            {/* Related */}

            <RelatedProducts
                products={relatedProducts}
                onProductClick={(
                    related
                ) =>
                    navigate(
                        `/user/menu/${related.id}`
                    )
                }
            />

        </div>
    );
};

export default ProductDetails;