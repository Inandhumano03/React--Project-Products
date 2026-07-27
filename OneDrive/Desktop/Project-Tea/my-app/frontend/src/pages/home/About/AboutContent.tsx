import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import Button from "../../../components/common/Button";
import SectionTitle from "../../../components/common/SectionTitle";

import AboutHighlights from "./AboutHighlights";
import type { AboutContentProps } from "./about.types";

const AboutContent = ({
    content,
    highlights,
}: AboutContentProps) => {
    return (
        <motion.div
            initial={{
                opacity: 0,
                x: 40,
            }}
            whileInView={{
                opacity: 1,
                x: 0,
            }}
            viewport={{
                once: true,
            }}
            transition={{
                duration: 0.6,
            }}
            className="flex flex-col"
        >
            {/* Section Title */}

            <SectionTitle
                badge={content.badge}
                title={content.title}
                subtitle={content.subtitle}
            />

            {/* Highlights */}

            <div className="mt-10 space-y-5">
                {highlights.map((highlight) => (
                    <AboutHighlights
                        key={highlight.id}
                        highlight={highlight}
                    />
                ))}
            </div>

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
                transition={{
                    delay: 0.2,
                    duration: 0.4,
                }}
                className="mt-10"
            >
                <Link to={content.buttonLink}>
                    <Button
                        size="lg"
                        variant="primary"
                        rightIcon={<ArrowRight size={18} />}
                    >
                        {content.buttonText}
                    </Button>
                </Link>
            </motion.div>
        </motion.div>
    );
};

export default AboutContent;