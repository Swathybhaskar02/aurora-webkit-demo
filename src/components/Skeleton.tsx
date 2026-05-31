import React from "react";
import "../styles/components/skeleton.css";

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  width?: string | number;
  height?: string | number;
  variant?: "rect" | "circle";
}

export const Skeleton: React.FC<SkeletonProps> = ({
  width = "100%",
  height = "100%",
  variant = "rect",
  className = "",
  style,
  ...props
}) => {
  return (
    <div
      className={`skeleton-base ${variant === "circle" ? "skeleton-circle" : ""} ${className}`}
      style={{
        width,
        height,
        ...style,
      }}
      aria-hidden="true"
      {...props}
    />
  );
};
