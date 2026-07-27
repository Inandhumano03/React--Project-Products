import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import type { ContactCardProps } from "./contact.types";

const ContactCard = ({
    item,
}: ContactCardProps) => {
    const Icon = item.icon;

    const CardContent = (
        <div
    className="
        group
        flex
        items-start
        gap-5
        rounded-3xl
        border
        border-white/10
        bg-white/5
        p-6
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
                    flex
                    h-14
                    w-14
                    shrink-0
                    items-center
                    justify-center
                    rounded-2xl
                    bg-amber-500/15
                    text-black-400
                    transition-transform
                    duration-300
                    group-hover:scale-110
                "
            >
                <Icon size={24} />
            </div>

            {/* Content */}

            <div className="min-w-0 flex-1">
                <h3
                    className="
                        text-lg
                        font-semibold
                        text-black
                    "
                >
                    {item.title}
                </h3>

                <p
                    className="
                        mt-2
                        break-words
                        text-base
                        font-medium
                        text-grey-200
                    "
                >
                    {item.value}
                </p>

                {item.description && (
                    <p
                        className="
                            mt-2
                            text-sm
                            leading-relaxed
                            text-grey-400
                        "
                    >
                        {item.description}
                    </p>
                )}
            </div>

            {item.href && (
                <ArrowUpRight
                    size={18}
                    className="
                        mt-1
                        text-grey-500
                        transition-all
                        duration-300
                        group-hover:text-amber-400
                    "
                />
            )}
        </div>
    );

    return (
        <motion.article
            initial={{
                opacity: 0,
                y: 20,
            }}
            whileInView={{
                opacity: 1,
                y: 0,
            }}
            viewport={{
                once: true,
            }}
            transition={{
                duration: 0.4,
            }}
        >
            {item.href ? (
                <a
                    href={item.href}
                    target={
                        item.href.startsWith("http")
                            ? "_blank"
                            : undefined
                    }
                    rel={
                        item.href.startsWith("http")
                            ? "noopener noreferrer"
                            : undefined
                    }
                    className="block"
                >
                    {CardContent}
                </a>
            ) : (
                CardContent
            )}
        </motion.article>
    );
};

export default ContactCard;