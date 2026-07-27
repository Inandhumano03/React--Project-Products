import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import Button from "../../../components/common/Button";
import Container from "../../../components/common/Container";
import SectionTitle from "../../../components/common/SectionTitle";

import CategoryCard from "./CategoryCard";

import {
    CATEGORY_DATA,
    CATEGORIES_CONTENT,
} from "./categories.utils";

const Categories = () => {
    return (
        <section
            id="categories"
            className="
                relative
                overflow-hidden
                py-12
            "
        >
            <Container>
                {/* Section Header */}

                <SectionTitle
                    badge={CATEGORIES_CONTENT.badge}
                    title={CATEGORIES_CONTENT.title}
                    subtitle={CATEGORIES_CONTENT.subtitle}
                />

                {/* Categories Grid */}

                <motion.div
                    initial={{
                        opacity: 0,
                        y: 40,
                    }}
                    whileInView={{
                        opacity: 1,
                        y: 0,
                    }}
                    viewport={{ once: true }}
                    transition={{
                        duration: 0.6,
                    }}
                    className="
                        mt-16
                        grid
                        gap-8
                        md:grid-cols-2
                        xl:grid-cols-3
                    "
                >
                    {CATEGORY_DATA.map((category) => (
                        <CategoryCard
                            key={category.id}
                            category={category}
                        />
                    ))}
                </motion.div>

                {/* CTA */}

                <motion.div
                    initial={{
                        opacity: 0,
                        y: 20,
                    }}
                    whileInView={{
                        opacity: 1,
                        y: 0,
                    }}
                    viewport={{ once: true }}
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
                    <Link
                        to={CATEGORIES_CONTENT.buttonLink}
                    >
                        <Button
                            size="lg"
                            variant="primary"
                            rightIcon={
                                <ArrowRight size={18} />
                            }
                        >
                            {CATEGORIES_CONTENT.buttonText}
                        </Button>
                    </Link>
                </motion.div>
            </Container>
        </section>
    );
};

export default Categories;