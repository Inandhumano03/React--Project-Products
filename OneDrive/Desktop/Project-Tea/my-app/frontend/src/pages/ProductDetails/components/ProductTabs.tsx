import { useState } from "react";
import { motion } from "framer-motion";
import {
    FileText,
    Leaf,
    Salad,
    Star,
} from "lucide-react";

import type {
    ProductTabType,
    ProductTabsProps,
} from "../product-details.types";

import {
    PRODUCT_TABS,
} from "../product-details.utils";

const TAB_ICONS = {
    description: FileText,
    ingredients: Leaf,
    nutrition: Salad,
    reviews: Star,
};

const ProductTabs = ({
    product,
}: ProductTabsProps) => {
    const [activeTab, setActiveTab] =
        useState<ProductTabType>(
            "description"
        );

    const renderContent = () => {
        switch (activeTab) {
            case "description":
                return (
                    <p className="leading-8 text-neutral-300">
                        {product.description}
                    </p>
                );

            case "ingredients":
                return (
                    <div className="space-y-3">
                        {product.ingredients
                            ?.length ? (
                            product.ingredients.map(
                                (
                                    ingredient,
                                    index
                                ) => (
                                    <div
                                        key={index}
                                        className="
                                            flex
                                            items-center
                                            gap-3
                                        "
                                    >
                                        <div
                                            className="
                                                h-2
                                                w-2
                                                rounded-full
                                                bg-amber-500
                                            "
                                        />

                                        <span className="text-neutral-300">
                                            {
                                                ingredient
                                            }
                                        </span>
                                    </div>
                                )
                            )
                        ) : (
                            <p className="text-neutral-500">
                                No ingredient
                                information
                                available.
                            </p>
                        )}
                    </div>
                );

            case "nutrition":
                return (
                    <p className="leading-8 text-neutral-300">
                        {product.nutrition ??
                            "Nutrition information is currently unavailable."}
                    </p>
                );

            case "reviews":
                return (
                    <div className="space-y-4">
                        {product.reviews
                            ?.length ? (
                            product.reviews.map(
                                (
                                    review,
                                    index
                                ) => (
                                    <div
                                        key={index}
                                        className="
                                            rounded-2xl
                                            border
                                            border-neutral-800
                                            bg-neutral-900
                                            p-5
                                        "
                                    >
                                        <div
                                            className="
                                                flex
                                                items-center
                                                justify-between
                                            "
                                        >
                                            <h4 className="font-semibold text-white">
                                                {
                                                    review.userName
                                                }
                                            </h4>

                                            <div className="flex items-center gap-1 text-yellow-400">
                                                <Star
                                                    size={
                                                        16
                                                    }
                                                    fill="currentColor"
                                                />

                                                {
                                                    review.rating
                                                }
                                            </div>
                                        </div>

                                        <p className="mt-3 text-neutral-300">
                                            {
                                                review.comment
                                            }
                                        </p>
                                    </div>
                                )
                            )
                        ) : (
                            <p className="text-neutral-500">
                                No reviews yet.
                            </p>
                        )}
                    </div>
                );

            default:
                return null;
        }
    };

    return (
        <div className="space-y-8">

            {/* Tabs */}

            <div
                className="
                    flex
                    gap-3
                    overflow-x-auto
                    pb-2
                "
            >
                {PRODUCT_TABS.map((tab) => {
                    const Icon =
                        TAB_ICONS[
                            tab.id
                        ];

                    const active =
                        activeTab ===
                        tab.id;

                    return (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() =>
                                setActiveTab(
                                    tab.id
                                )
                            }
                            className="
                                relative
                                shrink-0
                            "
                        >
                            <div
                                className={`
                                    flex
                                    items-center
                                    gap-2
                                    rounded-full
                                    px-5
                                    py-3
                                    text-sm
                                    font-medium
                                    transition-colors
                                    ${
                                        active
                                            ? "text-white"
                                            : "text-neutral-400 hover:text-white"
                                    }
                                `}
                            >
                                <Icon
                                    size={
                                        18
                                    }
                                />

                                {tab.label}
                            </div>

                            {active && (
                                <motion.div
                                    layoutId="product-tab"
                                    transition={{
                                        type: "spring",
                                        stiffness: 350,
                                        damping: 28,
                                    }}
                                    className="
                                        absolute
                                        inset-0
                                        -z-10
                                        rounded-full
                                        bg-gradient-to-r
                                        from-amber-500
                                        to-orange-500
                                    "
                                />
                            )}
                        </button>
                    );
                })}
            </div>

            {/* Content */}

            <motion.div
                key={activeTab}
                initial={{
                    opacity: 0,
                    y: 15,
                }}
                animate={{
                    opacity: 1,
                    y: 0,
                }}
                exit={{
                    opacity: 0,
                }}
                transition={{
                    duration: 0.25,
                }}
                className="
                    rounded-3xl
                    border
                    border-neutral-800
                    bg-neutral-900
                    p-8
                "
            >
                {renderContent()}
            </motion.div>
        </div>
    );
};

export default ProductTabs;