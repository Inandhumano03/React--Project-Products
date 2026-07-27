import GalleryImage from "./GalleryImage";

import type{ GalleryGridProps } from "./gallery.types";

const GalleryGrid = ({
    images,
}: GalleryGridProps) => {
    return (
        <div
            className="
                grid
                gap-6
                sm:grid-cols-2
                lg:grid-cols-3
            "
        >
            {images.map((image) => (
                <GalleryImage
                    key={image.id}
                    image={image}
                />
            ))}
        </div>
    );
};

export default GalleryGrid;