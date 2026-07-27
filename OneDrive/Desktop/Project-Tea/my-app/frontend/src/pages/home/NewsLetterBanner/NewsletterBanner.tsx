import { motion } from "framer-motion";

import Container from "../../../components/common/Container";
import SectionTitle from "../../../components/common/SectionTitle";

import NewsletterBenefits from "./NewsletterBenefits";
import NewsletterForm from "./NewsletterForm";

import {
    NEWSLETTER_BENEFITS,
    NEWSLETTER_CONTENT,
    NEWSLETTER_DECORATIONS,
} from "./newsletter.utils";

import type{
    NewsletterBannerProps,
    NewsletterFormData,
} from "./newsletter.types";

const NewsletterBanner = ({
    benefits = NEWSLETTER_BENEFITS,
}: NewsletterBannerProps) => {
    const handleSubscribe = (
        data: NewsletterFormData
    ) => {
        // Future API Integration
        console.log(data);
    };

    return (
        <section
            id="newsletter"
            className="
                relative
                overflow-hidden
                py-24
            "
        >
            {/* Background Decorations */}

            {NEWSLETTER_DECORATIONS.map((decoration) => (
                <motion.div
                    key={decoration.id}
                    animate={{
                        y: [0, -12, 0],
                    }}
                    transition={{
                        duration: 6,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className={`
                        absolute
                        pointer-events-none
                        ${decoration.className}
                    `}
                >
                    {decoration.icon}
                </motion.div>
            ))}

            <Container>
                {/* Section Header */}

                <SectionTitle
                    badge={NEWSLETTER_CONTENT.badge}
                    title={NEWSLETTER_CONTENT.title}
                    subtitle={NEWSLETTER_CONTENT.subtitle}
                />

                {/* Content */}

                <div
                    className="
                        mt-16
                        grid
                        items-center
                        gap-16
                        lg:grid-cols-2
                    "
                >
                    {/* Left */}

                    <NewsletterBenefits
                        benefits={benefits}
                    />

                    {/* Right */}

                    <NewsletterForm
                        onSubmit={handleSubscribe}
                    />
                </div>
            </Container>
        </section>
    );
};

export default NewsletterBanner;