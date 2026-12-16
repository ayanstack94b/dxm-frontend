
"use client";

import GalleryImageCard from "./GalleryImageCard";
import GalleryEmptyState from "./GalleryEmptyState";

export default function GalleryGrid({
    images = [],
    onImageClick,
}) {
    if (!images.length) {
        return <GalleryEmptyState />;
    }

    return (
        <div className="w-full min-w-0 columns-2 gap-4 sm:gap-5 xl:columns-3">
            {images.map((image, index) => (
                <GalleryImageCard
                    key={image.id}
                    image={image}
                    index={index}
                    onClick={onImageClick}
                />
            ))}
        </div>
    );
}
