import { motion } from "framer-motion";
import { Award } from "lucide-react";

import type{ AboutExperienceProps } from "./about.types";

const AboutExperience = ({
    experience,
}: AboutExperienceProps) => {
    return (
        <motion.div
            initial={{
                opacity: 0,
                scale: 0.9,
                y: 20,
            }}
            whileInView={{
                opacity: 1,
                scale: 1,
                y: 0,
            }}
            whileHover={{
                scale: 1.05,
                y: -4,
            }}
            viewport={{
                once: true,
            }}
            transition={{
                duration: 0.4,
            }}
            className="
                absolute
                -bottom-8
                -right-8
                z-20
                max-w-xs
                rounded-3xl
                border
                border-white/10
                bg-white/10
                p-6
                shadow-2xl
                backdrop-blur-xl
            "
        >
            <div className="flex items-center gap-4">
                <div
                    className="
                        flex
                        h-14
                        w-14
                        items-center
                        justify-center
                        rounded-2xl
                        bg-amber-500/20
                        text-amber-400
                    "
                >
                    <Award size={28} />
                </div>

                <div>
                    <h3
                        className="
                            text-3xl
                            font-bold
                            text-black
                        "
                    >
                        {experience.years}
                    </h3>

                    <p
                        className="
                            mt-1
                            text-sm
                            text-zinc-400
                        "
                    >
                        {experience.label}
                    </p>
                </div>
            </div>
        </motion.div>
    );
};

export default AboutExperience;