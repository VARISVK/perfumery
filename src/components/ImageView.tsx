"use client";
import React, { useState } from 'react';

interface ImageViewProps {
    src: string;
    alt: string;
    className?: string;
    onLoadError?: () => void;
}

/** An image that renders nothing if it fails to load. */
export const ImageView: React.FC<ImageViewProps> = ({ src, alt, className, onLoadError }) => {
    const [failedSrc, setFailedSrc] = useState<string | null>(null);

    if (failedSrc === src) return null;

    return (
        // Catalog file names are only known at runtime, so next/image is not used.
        // eslint-disable-next-line @next/next/no-img-element
        <img
            src={src}
            alt={alt}
            className={className}
            onError={() => {
                setFailedSrc(src);
                onLoadError?.();
            }}
            style={{ objectFit: 'contain', width: '100%', height: '100%' }}
        />
    );
};
