import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import type {
    ProductGalleryProps,
} from "../product-details.types";

const ProductGallery = ({
    images,
}: ProductGalleryProps) => {
    const [selectedImage, setSelectedImage] =
        useState(images[0] ?? "");

    useEffect(() => {
        setSelectedImage(images[0] ?? "");
    }, [images]);

    if (!images.length) {
        return (
            <div
                className="
                    flex
                    h-[500px]
                    items-center
                    justify-center
                    rounded-3xl
                    border
                    border-neutral-800
                    bg-neutral-900
                    text-neutral-500
                "
            >
                No Image Available
            </div>
        );
    }

    return (
        <div className="flex flex-col gap-6">

            {/* Hero Image */}

            <div
                className="
                    relative
                    overflow-hidden
                    rounded-3xl
                    border
                    border-neutral-800
                    bg-neutral-900
                "
            >
                <AnimatePresence mode="wait">
                    <motion.img
                        key={selectedImage}
                        src={selectedImage}
                        alt="Product"
                        initial={{
                            opacity: 0,
                            scale: 0.95,
                        }}
                        animate={{
                            opacity: 1,
                            scale: 1,
                        }}
                        exit={{
                            opacity: 0,
                            scale: 1.05,
                        }}
                        transition={{
                            duration: 0.35,
                        }}
                        whileHover={{
                            scale: 1.08,
                        }}
                        className="
                            h-[500px]
                            w-full
                            object-cover
                            cursor-zoom-in
                        "
                    />
                </AnimatePresence>
            </div>

            {/* Thumbnails */}

            <div
                className="
                    flex
                    gap-4
                    overflow-x-auto
                    pb-2
                "
            >
                {images.map((image, index) => {
                    const active =
                        image === selectedImage;

                    return (
                        <motion.button
                            key={index}
                            whileHover={{
                                scale: 1.08,
                            }}
                            whileTap={{
                                scale: 0.95,
                            }}
                            onClick={() =>
                                setSelectedImage(
                                    image
                                )
                            }
                            className={`
                                relative
                                h-24
                                w-24
                                shrink-0
                                overflow-hidden
                                rounded-2xl
                                border-2
                                transition-all
                                duration-300
                                ${
                                    active
                                        ? "border-amber-500"
                                        : "border-neutral-700 hover:border-neutral-500"
                                }
                            `}
                        >
                            <img
                                src={image}
                                alt={`Thumbnail ${
                                    index + 1
                                }`}
                                className="
                                    h-full
                                    w-full
                                    object-cover
                                "
                            />

                            {active && (
                                <motion.div
                                    layoutId="thumbnail-border"
                                    className="
                                        absolute
                                        inset-0
                                        rounded-2xl
                                        ring-2
                                        ring-amber-500
                                    "
                                />
                            )}
                        </motion.button>
                    );
                })}
            </div>
        </div>
    );
};

export default ProductGallery;