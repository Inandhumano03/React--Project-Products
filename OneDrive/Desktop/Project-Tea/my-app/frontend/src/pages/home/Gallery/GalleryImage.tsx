import { motion } from "framer-motion";

import GalleryOverlay from "./GalleryOverlay";

import type{ GalleryImageProps } from "./gallery.types";

const GalleryImage = ({
    image,
}: GalleryImageProps) => {
    return (
        <motion.article
            initial={{
                opacity: 0,
                y: 30,
            }}
            whileInView={{
                opacity: 1,
                y: 0,
            }}
            whileHover={{
                y: -6,
            }}
            viewport={{
                once: true,
            }}
            transition={{
                duration: 0.35,
            }}
            className="
                group
                relative
                overflow-hidden
                rounded-3xl
                cursor-pointer
                shadow-lg
            "
        >
            {/* Image */}

            <img
                src={image.image.src}
                alt={image.image.alt}
                loading="lazy"
                className="
                    h-80
                    w-full
                    object-cover
                    transition-transform
                    duration-500
                    group-hover:scale-110
                "
            />

            {/* Overlay */}

            <GalleryOverlay
                title={image.title}
                category={image.category}
            />
        </motion.article>
    );
};

export default GalleryImage;