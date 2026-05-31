import NextImage, { ImageProps as NextImageProps } from "next/image";
import React, { useState } from "react";
import { Skeleton } from "./Skeleton";
import "../styles/components/image.css";

export interface ImageProps extends Omit<NextImageProps, "fill" | "onLoadingComplete"> {
  aspectRatio?: "square" | "video" | "portrait" | "auto";
  fallbackSkeleton?: boolean;
  /** Set true for transparent background on the image wrapper. Defaults to false. */
  transparent?: boolean;
  /** Custom object-fit mode for the inner image content. Defaults to 'cover'. */
  objectFit?: "cover" | "contain" | "fill" | "none";
}

export const Image: React.FC<ImageProps> = ({
  aspectRatio = "auto",
  fallbackSkeleton = true,
  transparent = false,
  objectFit,
  className = "",
  alt,
  style,
  ...props
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  const aspectClass = aspectRatio !== "auto" ? `image-aspect-${aspectRatio}` : "";

  // Handle Vite CommonJS interop where NextImage might be an object with a default property
  const ResolvedNextImage =
    (NextImage as unknown as { default: typeof NextImage }).default || NextImage;

  return (
    <div
      className={`image-wrapper ${aspectClass} ${className}`}
      style={{
        ...(transparent ? { backgroundColor: "transparent" } : {}),
        ...style,
      }}
    >
      {!isLoaded && !hasError && fallbackSkeleton && (
        <Skeleton style={{ position: "absolute", inset: 0, zIndex: 1 }} />
      )}

      {hasError ? (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "var(--surface)",
          }}
        >
          <span style={{ fontSize: "0.875rem", color: "var(--foreground-muted)" }}>
            Image failed to load
          </span>
        </div>
      ) : (
        <ResolvedNextImage
          fill
          unoptimized={true}
          alt={alt || "Image"}
          className={`image-content ${isLoaded ? "image-loaded" : "image-loading"}`}
          style={{ objectFit: objectFit || "cover" }}
          onLoad={() => setIsLoaded(true)}
          onError={() => setHasError(true)}
          {...props}
        />
      )}
    </div>
  );
};
