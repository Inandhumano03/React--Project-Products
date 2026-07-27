import { motion } from "framer-motion";
import {
    FLOATING_BADGES,
    HERO_CONTENT,
} from "./hero.utils";

const HeroImage = () => {
    return (
        <div
            className="
                relative
                flex
                items-center
                justify-center
                py-10
            "
        >
            {/* ==============================
                    Background Glow
            ============================== */}

            <div
                className="
                    absolute
                    h-[560px]
                    w-[560px]
                    rounded-full
                    bg-amber-500/20
                    blur-[180px]
                "
            />

            {/* ==============================
                    Outer Rotating Ring
            ============================== */}

            <motion.div
                animate={{ rotate: 360 }}
                transition={{
                    duration: 40,
                    repeat: Infinity,
                    ease: "linear",
                }}
                className="
                    absolute
                    h-[520px]
                    w-[520px]
                    rounded-full
                    border
                    border-dashed
                    border-amber-400/20
                "
            />

            {/* ==============================
                    Inner Glow Ring
            ============================== */}

            <div
                className="
                    absolute
                    h-[430px]
                    w-[430px]
                    rounded-full
                    border-4
                    border-amber-400
                    shadow-[0_0_80px_rgba(251,191,36,0.35)]
                "
            />

            {/* ==============================
                    Steam Effect
            ============================== */}

            <motion.div
                animate={{
                    y: [-10, -25, -10],
                    opacity: [0.15, 0.35, 0.15],
                }}
                transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="
                    absolute
                    top-6
                    left-1/2
                    h-40
                    w-24
                    -translate-x-1/2
                    rounded-full
                    bg-white/10
                    blur-3xl
                "
            />

            {/* ==============================
                    Circular Image
            ============================== */}

            <motion.div
                animate={{
                    y: [0, -10, 0],
                }}
                transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                whileHover={{
                    scale: 1.04,
                }}
                className="
                    relative
                    z-20
                    h-[400px]
                    w-[400px]
                    overflow-hidden
                    rounded-full
                    border-[8px]
                    border-amber-400
                    shadow-[0_25px_80px_rgba(0,0,0,0.55)]
                "
            >
                <img
                    src={HERO_CONTENT.image}
                    alt="Premium Coffee"
                    className="
                        h-full
                        w-full
                        object-cover
                        transition-transform
                        duration-700
                        group-hover:scale-110
                    "
                />

                {/* Dark Gradient */}

                <div
                    className="
                        absolute
                        inset-0
                        bg-gradient-to-t
                        from-black/30
                        via-transparent
                        to-transparent
                    "
                />
            </motion.div>

            {/* ==============================
                    Floating Badges
            ============================== */}

            {FLOATING_BADGES.map((badge) => (
                <motion.div
                    key={badge.id}
                    className={`
                        absolute
                        z-30
                        ${badge.className}
                        flex
                        items-center
                        gap-3
                        rounded-2xl
                        border
                        border-white/10
                        bg-white/10
                        px-5
                        py-4
                        text-white
                        shadow-2xl
                        backdrop-blur-xl
                    `}
                    animate={{
                        y: [0, -10, 0],
                    }}
                    transition={{
                        duration: 4,
                        repeat: Infinity,
                        delay: badge.id * 0.5,
                    }}
                    whileHover={{
                        scale: 1.08,
                    }}
                >
                    <div
                        className="
                            flex
                            h-10
                            w-10
                            items-center
                            justify-center
                            rounded-full
                            bg-amber-500/20
                            text-amber-300
                        "
                    >
                        {badge.icon}
                    </div>

                    <span className="font-medium whitespace-nowrap">
                        {badge.title}
                    </span>
                </motion.div>
            ))}
        </div>
    );
};

export default HeroImage;