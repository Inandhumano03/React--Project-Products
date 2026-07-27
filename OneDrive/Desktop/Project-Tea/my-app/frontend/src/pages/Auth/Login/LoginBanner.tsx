import { motion } from "framer-motion";
import { CheckCircle2, Coffee } from "lucide-react";

import type{
    LoginBannerProps,
} from "./login.types";

import {
    LOGIN_DECORATIONS,
} from "./login.utils";

const LoginBanner = ({
    content,
    features,
}: LoginBannerProps) => {
    return (
        <div
            className="
                relative
                hidden
                overflow-hidden
                rounded-3xl
                bg-gradient-to-br
                from-amber-500
                via-orange-500
                to-amber-700
                p-10
                text-black
                lg:flex
                lg:flex-col
                lg:justify-between
            "
        >
            {/* Floating Decorations */}

            {LOGIN_DECORATIONS.map(
                (decoration) => (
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
                            opacity-40
                            ${decoration.className}
                        `}
                    >
                        {decoration.icon}
                    </motion.div>
                )
            )}

            {/* Brand */}

            <motion.div
                initial={{
                    opacity: 0,
                    y: 20,
                }}
                animate={{
                    opacity: 1,
                    y: 0,
                }}
                transition={{
                    duration: 0.5,
                }}
            >
                <div
                    className="
                        mb-8
                        flex
                        h-16
                        w-16
                        items-center
                        justify-center
                        rounded-2xl
                        bg-white/15
                        backdrop-blur-sm
                    "
                >
                    <Coffee size={34} />
                </div>

                <span
                    className="
                        inline-flex
                        rounded-full
                        bg-white/20
                        px-4
                        py-1
                        text-sm
                        font-medium
                    "
                >
                    {content.badge}
                </span>

                <h1
                    className="
                        mt-6
                        text-5xl
                        font-bold
                        leading-tight
                    "
                >
                    {content.title}
                </h1>

                <p
                    className="
                        mt-6
                        max-w-lg
                        text-lg
                        leading-8
                        text-black/90
                    "
                >
                    {content.subtitle}
                </p>
            </motion.div>

            {/* Features */}

            <motion.div
                initial={{
                    opacity: 0,
                    y: 20,
                }}
                animate={{
                    opacity: 1,
                    y: 0,
                }}
                transition={{
                    delay: 0.3,
                    duration: 0.5,
                }}
                className="space-y-5"
            >
                {features.map((feature) => (
                    <div
                        key={feature.id}
                        className="
                            flex
                            items-start
                            gap-4
                        "
                    >
                        <div
                            className="
                                mt-1
                                flex
                                h-8
                                w-8
                                items-center
                                justify-center
                                rounded-full
                                bg-white/20
                            "
                        >
                            <CheckCircle2
                                size={18}
                            />
                        </div>

                        <div>
                            <h3
                                className="
                                    text-lg
                                    font-semibold
                                "
                            >
                                {feature.title}
                            </h3>

                            <p
                                className="
                                    mt-1
                                    text-sm
                                    leading-6
                                    text-black/80
                                "
                            >
                                {feature.description}
                            </p>
                        </div>
                    </div>
                ))}
            </motion.div>
        </div>
    );
};

export default LoginBanner;