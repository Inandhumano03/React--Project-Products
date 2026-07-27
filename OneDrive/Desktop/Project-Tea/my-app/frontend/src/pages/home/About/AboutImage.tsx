import { motion } from "framer-motion";

import AboutExperience from "./AboutExperience";

import {
    ABOUT_DECORATIONS,
} from "./about.utils";

import type{
    AboutImageProps,
} from "./about.types";

const AboutImage = ({
    image,
    experience,
}: AboutImageProps) => {
    return (
        <div className="relative">
            {/* Floating Decorations */}

            {ABOUT_DECORATIONS.map((decoration) => (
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
                    className={`absolute z-20 ${decoration.className}`}
                >
                    {decoration.icon}
                </motion.div>
            ))}

            {/* Image */}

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
                className="
                    relative
                    overflow-hidden
                    rounded-[2rem]
                    border
                    border-white/10
                    shadow-2xl
                "
            >
                <img
                    src={image.src}
                    alt={image.alt}
                    className="
                        h-full
                        w-full
                        object-cover
                        transition-transform
                        duration-700
                        hover:scale-105
                    "
                />

                {/* Gradient Overlay */}

                <div
                    className="
                        absolute
                        inset-0
                        bg-gradient-to-t
                        from-black/40
                        via-transparent
                        to-transparent
                    "
                />
            </motion.div>

            {/* Experience Badge */}

            <AboutExperience
                experience={experience}
            />
        </div>
    );
};

export default AboutImage;