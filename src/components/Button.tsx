// Button Shape Contract:
// - `rect`   : No border radius (0px) – applies to all suites.
// - `rounded`: Uses suite's `--btn-border-radius` variable (e.g., 0.375rem for portfolio, 9999px for ecom).
// - `pill`   : Forces a large radius (9999px) to create a pill shape, regardless of suite.

import clsx from "clsx";
import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { Badge } from "./Badge";

export type ButtonVariant = "primary" | "urgency" | "secondary" | "icon" | "link";
export type ButtonShape = "rect" | "rounded" | "pill";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  shape?: ButtonShape;
  loading?: boolean;
  icon?: ReactNode;
  iconPosition?: "left" | "right";
  badgeCount?: number | string;
  children?: ReactNode;
  fullWidth?: boolean;
  title?: string;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      shape = "rounded",
      loading = false,
      disabled = false,
      icon,
      iconPosition = "left",
      badgeCount,
      children,
      fullWidth = false,
      className,
      type = "button",
      title,
      ...rest
    },
    ref
  ) => {
    const isIconOnly = variant === "icon";
    const isLink = variant === "link";
    const isDisabled = disabled || loading;
    const content = children || title;

    const buttonClasses = clsx(
      "btn-base",
      {
        "btn-primary": variant === "primary",
        "btn-urgency": variant === "urgency",
        "btn-secondary": variant === "secondary",
        "btn-icon-only": variant === "icon",
        "btn-link": variant === "link",
        "w-full": fullWidth,
        "opacity-50 cursor-not-allowed pointer-events-none": isDisabled,
        "btn-shape-rect": shape === "rect" && !isLink,
        "btn-shape-rounded": shape === "rounded" && !isLink,
        "btn-shape-pill": shape === "pill" && !isLink,
      },
      className
    );

    return (
      <button
        ref={ref}
        type={type}
        disabled={isDisabled}
        aria-disabled={isDisabled}
        aria-busy={loading}
        className={buttonClasses}
        {...rest}
      >
        <span className="flex items-center gap-2">
          {loading && (
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
          )}
          {!loading && icon && iconPosition === "left" && (
            <span className="flex-shrink-0">{icon}</span>
          )}
          {!isIconOnly && content && <span>{content}</span>}
          {!loading && icon && iconPosition === "right" && (
            <span className="flex-shrink-0">{icon}</span>
          )}
          {badgeCount !== undefined && badgeCount !== "" && (
            <Badge variant="counter" count={badgeCount} className="btn-badge-overlay" />
          )}
        </span>
      </button>
    );
  }
);

Button.displayName = "Button";
export default Button;
