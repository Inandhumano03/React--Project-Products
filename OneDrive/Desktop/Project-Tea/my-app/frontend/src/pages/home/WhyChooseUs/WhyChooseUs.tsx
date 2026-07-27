import { motion } from "framer-motion";

import Container from "../../../components/common/Container";
import SectionTitle from "../../../components/common/SectionTitle";

import FeatureCard from "./FeatureCard";
import FeatureStats from "./FeatureStats";

import {
    FEATURE_DECORATIONS,
    FEATURE_STATS,
    FEATURES,
    WHY_CHOOSE_US_CONTENT,
} from "./why-choose-us.utils";

import type{ WhyChooseUsProps } from "./why-choose-us.types";

const WhyChooseUs = ({
    features = FEATURES,
}: WhyChooseUsProps) => {
    return (
        <section
            id="why-choose-us"
            className="relative overflow-hidden py-24"
        >
            {/* Decorative Background */}

            {FEATURE_DECORATIONS.map((decoration) => (
                <motion.div
                    key={decoration.id}
                    animate={{
                        y: [-8, 8, -8],
                    }}
                    transition={{
                        duration: 5,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className={`absolute ${decoration.className}`}
                >
                    {decoration.icon}
                </motion.div>
            ))}

            <Container>
                {/* Section Heading */}

                <SectionTitle
                    badge={WHY_CHOOSE_US_CONTENT.badge}
                    title={WHY_CHOOSE_US_CONTENT.title}
                    subtitle={WHY_CHOOSE_US_CONTENT.subtitle}
                    centered
                />

                {/* Feature Cards */}

                <div
                    className="
                        mt-16
                        grid
                        gap-8
                        md:grid-cols-2
                        xl:grid-cols-4
                    "
                >
                    {features.map((feature) => (
                        <FeatureCard
                            key={feature.id}
                            feature={feature}
                        />
                    ))}
                </div>

                {/* Statistics */}

                <div
                    className="
                        mt-20
                        grid
                        grid-cols-2
                        gap-6
                        lg:grid-cols-4
                    "
                >
                    {FEATURE_STATS.map((stat) => (
                        <FeatureStats
                            key={stat.id}
                            stat={stat}
                        />
                    ))}
                </div>
            </Container>
        </section>
    );
};

export default WhyChooseUs;