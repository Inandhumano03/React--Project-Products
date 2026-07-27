import { motion } from "framer-motion";

import Container from "../../../components/common/Container";
import SectionTitle from "../../../components/common/SectionTitle";

import GalleryGrid from "./GalleryGrid";

import {
    GALLERY_CONTENT,
    GALLERY_DECORATIONS,
    GALLERY_IMAGES,
} from "./gallery.utils";

import type{ GalleryProps } from "./gallery.types";

const Gallery = ({
    images = GALLERY_IMAGES,
}: GalleryProps) => {
    return (
        <section
            id="gallery"
            className="
                relative
                overflow-hidden
                py-24
            "
        >
            {/* Background Decorations */}

            {GALLERY_DECORATIONS.map((decoration) => (
                <motion.div
                    key={decoration.id}
                    animate={{
                        y: [0, -15, 0],
                    }}
                    transition={{
                        duration: 6,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className={`
                        absolute
                        pointer-events-none
                        ${decoration.className}
                    `}
                >
                    {decoration.icon}
                </motion.div>
            ))}

            <Container>
                {/* Section Header */}

                <SectionTitle
                    badge={GALLERY_CONTENT.badge}
                    title={GALLERY_CONTENT.title}
                    subtitle={GALLERY_CONTENT.subtitle}
                    centered
                />

                {/* Gallery */}

                <div className="mt-16">
                    <GalleryGrid images={images} />
                </div>
            </Container>
        </section>
    );
};

export default Gallery;