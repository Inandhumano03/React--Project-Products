import { motion } from "framer-motion";
import {
    Coffee,
    Star,
    CakeSlice,
    CupSoda,
    ArrowRight,
} from "lucide-react";

import Button from "../../../components/common/Button";
import type { MenuHeaderContent } from "../menu.types";

interface MenuHeaderProps {
    content: MenuHeaderContent;
}

const stats = [
    {
        icon: <Coffee size={20} />,
        value: "25+",
        label: "Coffee",
    },
    {
        icon: <CupSoda size={20} />,
        value: "15+",
        label: "Tea",
    },
    {
        icon: <CakeSlice size={20} />,
        value: "30+",
        label: "Desserts",
    },
    {
        icon: <Star size={20} />,
        value: "4.9",
        label: "Rating",
    },
];

const MenuHeader = ({
    content,
}: MenuHeaderProps) => {
    return (
        <section className="relative overflow-hidden py-24">

            {/* Background */}

            <div className="absolute inset-0 -z-10">

                <div className="absolute left-0 top-20 h-72 w-72 rounded-full bg-amber-500/15 blur-[140px]" />

                <div className="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-orange-500/10 blur-[150px]" />

                <div className="absolute left-1/2 top-1/2 h-52 w-52 -translate-x-1/2 -translate-y-1/2 rounded-full bg-yellow-400/5 blur-[120px]" />

            </div>

            <motion.div
                initial={{
                    opacity: 0,
                    y: 30,
                }}
                animate={{
                    opacity: 1,
                    y: 0,
                }}
                transition={{
                    duration: 0.8,
                }}
                className="mx-auto max-w-5xl text-center"
            >

                {/* Badge */}

                <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-5 py-2 text-sm font-medium text-amber-300 backdrop-blur-xl">

                    <Coffee size={18} />

                    Premium Coffee Experience

                </div>

                {/* Title */}

                <h1 className="mt-8 bg-gradient-to-r from-white via-amber-200 to-orange-400 bg-clip-text text-5xl font-black leading-tight text-transparent lg:text-7xl">

                    {content.title}

                </h1>

                {/* Subtitle */}

                <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-neutral-400">

                    {content.subtitle}

                </p>

                {/* CTA */}

                <div className="mt-10 flex justify-center">

                    <Button
                        size="lg"
                        className="group"
                        onClick={() => {
                            document
                                .getElementById("menu-filters")
                                ?.scrollIntoView({
                                    behavior: "smooth",
                                    block: "start",
                                });
                        }}
                    >
                        Explore Collection

                        <ArrowRight
                            size={18}
                            className="ml-2 transition group-hover:translate-x-1"
                        />
                    </Button>

                </div>

                {/* Statistics */}

                <div className="mt-20 grid grid-cols-2 gap-6 md:grid-cols-4">

                    {stats.map((item) => (

                        <motion.div
                            key={item.label}
                            whileHover={{
                                y: -5,
                            }}
                            className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
                        >

                            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-amber-500/20 text-amber-400">

                                {item.icon}

                            </div>

                            <h3 className="text-3xl font-bold text-white">

                                {item.value}

                            </h3>

                            <p className="mt-2 text-sm text-neutral-400">

                                {item.label}

                            </p>

                        </motion.div>

                    ))}

                </div>

            </motion.div>

        </section>
    );
};

export default MenuHeader;