import { motion } from "framer-motion";
import { Coffee, Star } from "lucide-react";

import type{ CTAImageProps } from "./cta.types";

const CTAImage = ({
    image,
}: CTAImageProps) => {
    return (
        <motion.div
            initial={{
                opacity: 0,
                x: 60,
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
            className="relative"
        >
            {/* Glow */}

            <div
                className="
                    absolute
                    inset-0
                    rounded-[2rem]
                    bg-gradient-to-r
                    from-amber-400/20
                    via-orange-400/10
                    to-yellow-300/20
                    blur-3xl
                "
            />

            {/* Main Image */}

            <motion.img
                src={image.src}
                alt={image.alt}
                whileHover={{
                    scale: 1.04,
                }}
                transition={{
                    duration: 0.4,
                }}
                className="
                    relative
                    z-10
                    h-full
                    w-full
                    rounded-[2rem]
                    object-cover
                    shadow-2xl
                "
            />

            {/* Premium Badge */}

            <motion.div
                initial={{
                    opacity: 0,
                    y: -20,
                }}
                whileInView={{
                    opacity: 1,
                    y: 0,
                }}
                transition={{
                    delay: 0.3,
                }}
                className="
                    absolute
                    top-6
                    left-6
                    z-20
                    flex
                    items-center
                    gap-2
                    rounded-full
                    border
                    border-white/20
                    bg-white/10
                    px-4
                    py-2
                    text-sm
                    font-medium
                    text-black
                    backdrop-blur-xl
                "
            >
                <Star
                    size={16}
                    className="fill-amber-400 text-amber-400"
                />

                Premium Quality
            </motion.div>

            {/* Floating Card */}

            <motion.div
                initial={{
                    opacity: 0,
                    y: 20,
                }}
                whileInView={{
                    opacity: 1,
                    y: 0,
                }}
                animate={{
                    y: [0, -8, 0],
                }}
                transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="
                    absolute
                    -bottom-6
                    -left-6
                    z-20
                    rounded-2xl
                    border
                    border-white/10
                    bg-zinc-900/80
                    px-5
                    py-4
                    shadow-xl
                    backdrop-blur-xl
                "
            >
                <div className="flex items-center gap-3">
                    <div
                        className="
                            flex
                            h-12
                            w-12
                            items-center
                            justify-center
                            rounded-full
                            bg-amber-500/20
                        "
                    >
                        <Coffee
                            size={22}
                            className="text-amber-400"
                        />
                    </div>

                    <div>
                        <p
                            className="
                                text-lg
                                font-bold
                                text-black
                            "
                        >
                            Fresh Daily
                        </p>

                        <p
                            className="
                                text-sm
                                text-zinc-400
                            "
                        >
                            Handcrafted with care
                        </p>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
};

export default CTAImage;