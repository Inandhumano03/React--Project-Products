import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import type{ ContactSocialsProps } from "./contact.types";

const ContactSocials = ({
    socials,
}: ContactSocialsProps) => {
    return (
        <div className="mt-10">
            <h3
                className="
                    mb-5
                    text-lg
                    font-semibold
                    text-500
                "
            >
                Follow Us
            </h3>

            <div className="flex flex-wrap gap-4">
                {socials.map((social, index) => {
                    const Icon = social.icon;

                    return (
                        <motion.a
                            key={social.id}
                            href={social.href}
                            target="_blank"
                            rel="noopener noreferrer"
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
                                y: -4,
                                scale: 1.05,
                            }}
                            whileTap={{
                                scale: 0.95,
                            }}
                            viewport={{
                                once: true,
                            }}
                            transition={{
                                duration: 0.3,
                                delay: index * 0.08,
                            }}
                            className="
                                group
                                flex
                                items-center
                                gap-3
                                rounded-2xl
                                border
                                border-white/10
                                bg-white/5
                                px-5
                                py-3
                                backdrop-blur-xl
                                transition-all
                                duration-300
                                hover:border-amber-400/30
                                hover:bg-white/10
                            "
                        >
                            {/* Icon */}

                            <div
                                className="
                                    flex
                                    h-11
                                    w-11
                                    items-center
                                    justify-center
                                    rounded-xl
                                    bg-amber-500/15
                                    text-black-400
                                    transition-transform
                                    duration-300
                                    group-hover:scale-110
                                "
                            >
                                <Icon size={20} />
                            </div>

                            {/* Name */}

                            <span
                                className="
                                    font-medium
                                    text-grey-200
                                    transition-colors
                                    group-hover:text-black
                                "
                            >
                                {social.name}
                            </span>

                            {/* Arrow */}

                            <ArrowUpRight
                                size={18}
                                className="
                                    ml-auto
                                    text-zinc-500
                                    transition-colors
                                    duration-300
                                    group-hover:text-amber-400
                                "
                            />
                        </motion.a>
                    );
                })}
            </div>
        </div>
    );
};

export default ContactSocials;