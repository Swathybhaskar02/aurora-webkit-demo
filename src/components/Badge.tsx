import React from "react";
import "../styles/components/badge.css";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "pill" | "counter";
  count?: number | string;
  children?: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({
  variant = "pill",
  count,
  children,
  className = "",
  ...props
}) => {
  const isCounter = variant === "counter";

  // Render counter variant
  if (isCounter) {
    const displayCount = typeof count === "number" && count > 99 ? "99+" : count;
    return (
      <span className={`badge-base badge-counter ${className}`} {...props}>
        <span className="badge-counter-text">{displayCount}</span>
      </span>
    );
  }

  // Render standard pill variant
  return (
    <span className={`badge-base badge-pill ${className}`} {...props}>
      {children}
    </span>
  );
};
