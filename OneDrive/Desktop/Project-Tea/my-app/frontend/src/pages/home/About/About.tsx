import { motion } from "framer-motion";

import Container from "../../../components/common/Container";

import AboutContent from "./AboutContent";
import AboutImage from "./AboutImage";

import {
    ABOUT_CONTENT,
    ABOUT_EXPERIENCE,
    ABOUT_HIGHLIGHTS,
    ABOUT_IMAGE,
} from "./about.utils";

import type{ AboutProps } from "./about.types";

const About = ({
    highlights = ABOUT_HIGHLIGHTS,
}: AboutProps) => {
    return (
        <section
            id="about"
            className="
                relative
                overflow-hidden
                py-24
            "
        >
            <Container>
                <div
                    className="
                        grid
                        items-center
                        gap-16
                        lg:grid-cols-2
                    "
                >
                    {/* Left Content */}

                    <motion.div
                        initial={{
                            opacity: 0,
                            x: -40,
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
                    >
                        <AboutImage
                            image={ABOUT_IMAGE}
                            experience={ABOUT_EXPERIENCE}
                        />
                    </motion.div>

                    {/* Right Content */}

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
                            delay: 0.1,
                        }}
                    >
                        <AboutContent
                            content={ABOUT_CONTENT}
                            highlights={highlights}
                        />
                    </motion.div>
                </div>
            </Container>
        </section>
    );
};

export default About;