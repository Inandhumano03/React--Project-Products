import { useState } from "react";
import { motion } from "framer-motion";
import { User } from "lucide-react";

import type{ TestimonialAvatarProps } from "./testimonials.types";

const TestimonialAvatar = ({
    src,
    alt,
    name,
}: TestimonialAvatarProps) => {
    const [imageError, setImageError] = useState(false);

    const initials = name
        .split(" ")
        .map((word) => word[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();

    return (
        <motion.div
            whileHover={{
                scale: 1.05,
            }}
            transition={{
                duration: 0.2,
            }}
            className="
                relative
                h-14
                w-14
                overflow-hidden
                rounded-full
                border-2
                border-amber-400/20
                bg-zinc-800
                shadow-md
            "
        >
            {!imageError && src ? (
                <img
                    src={src}
                    alt={alt}
                    onError={() => setImageError(true)}
                    className="
                        h-full
                        w-full
                        object-cover
                    "
                />
            ) : (
                <div
                    className="
                        flex
                        h-full
                        w-full
                        items-center
                        justify-center
                        bg-gradient-to-br
                        from-amber-500
                        to-orange-500
                        text-sm
                        font-bold
                        text-black
                    "
                >
                    {initials || <User size={20} />}
                </div>
            )}
        </motion.div>
    );
};

export default TestimonialAvatar;