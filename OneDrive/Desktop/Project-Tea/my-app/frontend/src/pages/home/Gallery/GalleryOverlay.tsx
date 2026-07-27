import { motion } from "framer-motion";
import { ArrowUpRight, Camera } from "lucide-react";

import type{ GalleryOverlayProps } from "./gallery.types";

const GalleryOverlay = ({
    title,
    category,
}: GalleryOverlayProps) => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="
                absolute
                inset-0
                flex
                flex-col
                justify-end
                bg-gradient-to-t
                from-black/80
                via-black/30
                to-transparent
                p-6
                opacity-0
                transition-opacity
                duration-300
                group-hover:opacity-100
            "
        >
            {/* Category */}

            <div
                className="
                    mb-3
                    inline-flex
                    w-fit
                    items-center
                    gap-2
                    rounded-full
                    bg-white/15
                    px-3
                    py-1
                    text-xs
                    font-medium
                    text-black
                    backdrop-blur-md
                "
            >
                <Camera size={14} />

                <span>{category}</span>
            </div>

            {/* Title */}

            <h3
                className="
                    text-xl
                    font-semibold
                    text-black
                "
            >
                {title}
            </h3>

            {/* Action */}

            <div
                className="
                    mt-3
                    inline-flex
                    items-center
                    gap-2
                    text-sm
                    font-medium
                    text-amber-300
                "
            >
                <span>View Image</span>

                <ArrowUpRight size={16} />
            </div>
        </motion.div>
    );
};

export default GalleryOverlay;