import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

import type{ NewsletterBenefitsProps } from "./newsletter.types";

const NewsletterBenefits = ({
    benefits,
}: NewsletterBenefitsProps) => {
    return (
        <div className="mt-10 space-y-5">
            {benefits.map((benefit, index) => (
                <motion.div
                    key={benefit.id}
                    initial={{
                        opacity: 0,
                        x: -20,
                    }}
                    whileInView={{
                        opacity: 1,
                        x: 0,
                    }}
                    viewport={{
                        once: true,
                    }}
                    transition={{
                        duration: 0.35,
                        delay: index * 0.1,
                    }}
                    className="
                        group
                        flex
                        items-start
                        gap-4
                        rounded-2xl
                        border
                        border-white/10
                        bg-white/5
                        p-5
                        backdrop-blur-xl
                        transition-all
                        duration-300
                        hover:-translate-y-1
                        hover:border-amber-400/30
                        hover:bg-white/10
                    "
                >
                    {/* Icon */}

                    <div
                        className="
                            mt-1
                            flex
                            h-11
                            w-11
                            shrink-0
                            items-center
                            justify-center
                            rounded-xl
                            bg-amber-500/15
                            text-amber-400
                            transition-transform
                            duration-300
                            group-hover:scale-110
                        "
                    >
                        <CheckCircle2 size={20} />
                    </div>

                    {/* Content */}

                    <div className="min-w-0">
                        <h3
                            className="
                                text-lg
                                font-semibold
                                text-black
                            "
                        >
                            {benefit.title}
                        </h3>

                        {benefit.description && (
                            <p
                                className="
                                    mt-2
                                    text-sm
                                    leading-relaxed
                                    text-zinc-400
                                "
                            >
                                {benefit.description}
                            </p>
                        )}
                    </div>
                </motion.div>
            ))}
        </div>
    );
};

export default NewsletterBenefits;