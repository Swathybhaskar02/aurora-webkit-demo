import clsx from "clsx";
import React from "react";
import "../styles/components/label.css";

export type LabelVariant = "default" | "accent" | "muted" | "price" | "success" | "warning";
export type LabelSize = "sm" | "md" | "lg";

export interface LabelProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Visual style variant */
  variant?: LabelVariant;
  /** Size of the label */
  size?: LabelSize;
  /** Optional prefix text (e.g., "Starting from") */
  prefix?: string;
  /** The main label content */
  children: React.ReactNode;
}

export const Label = React.forwardRef<HTMLSpanElement, LabelProps>(
  ({ variant = "default", size = "md", prefix, children, className, ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={clsx("label-base", `label-${variant}`, `label-${size}`, className)}
        {...props}
      >
        {prefix && <span className="label-prefix">{prefix}</span>}
        <span className="label-content">{children}</span>
      </span>
    );
  }
);

Label.displayName = "Label";
export default Label;
