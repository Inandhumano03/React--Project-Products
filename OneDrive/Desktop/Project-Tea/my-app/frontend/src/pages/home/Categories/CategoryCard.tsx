import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import Card from "../../../components/common/Card";
import Button from "../../../components/common/Button";

import CategoryIcon from "./CategoryIcon";
import CategoryStats from "./CategoryStats";

import type { CategoryCardProps } from "./categories.types";
import { getCategoryColor } from "./categories.utils";

const CategoryCard = ({
    category,
}: CategoryCardProps) => {
    const colors = getCategoryColor(category.name);

    return (
        <motion.div
            whileHover={{ y: -10 }}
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
                {/* Image */}

                <div className="relative h-72 overflow-hidden">
                    <img
                        src={category.image}
                        alt={category.name}
                        className="
                            h-full
                            w-full
                            object-cover
                            transition-transform
                            duration-500
                            group-hover:scale-110
                        "
                    />

                    {/* Gradient */}

                    <div
                        className={`
                            absolute
                            inset-0
                            bg-gradient-to-t
                            ${colors.background}
                            via-black/30
                            to-transparent
                        `}
                    />

                    {/* Badge */}

                    {category.badge && (
                        <span
                            className={`
                                absolute
                                left-5
                                top-5
                                rounded-full
                                px-3
                                py-1
                                text-xs
                                font-semibold
                                ${category.badge.color}
                            `}
                        >
                            {category.badge.text}
                        </span>
                    )}

                    {/* Floating Icon */}

                    <div className="absolute bottom-5 left-5">
                        <CategoryIcon
                            icon={category.icon}
                            color={colors.icon}
                        />
                    </div>
                </div>

                {/* Content */}

                <div
                    className="
                        flex
                        flex-1
                        flex-col
                        p-6
                    "
                >
                    {/* Title */}

                    <h3
                        className="
                            h-16
                            text-2xl
                            font-bold
                            text-black
                            line-clamp-2
                        "
                    >
                        {category.name}
                    </h3>

                    {/* Description */}

                    <p
                        className="
                            mt-4
                            h-16
                            text-sm
                            leading-relaxed
                            text-zinc-400
                            line-clamp-3
                        "
                    >
                        {category.description}
                    </p>

                    {/* Stats */}

                    <div className="mt-5">
                        <CategoryStats
                            productCount={category.productCount}
                        />
                    </div>

                    {/* Button */}

                    <div className="mt-auto pt-6">
                        <Link to={category.route}>
                            <Button
                                fullWidth
                                variant="outline"
                                rightIcon={
                                    <ArrowRight size={18} />
                                }
                            >
                                Explore Category
                            </Button>
                        </Link>
                    </div>
                </div>
            </Card>
        </motion.div>
    );
};

export default CategoryCard;