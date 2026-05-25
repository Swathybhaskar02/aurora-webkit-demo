// Button Shape Contract:
// - `rect`   : No border radius (0px) – applies to all suites.
// - `rounded`: Uses suite's `--btn-border-radius` variable (e.g., 0.375rem for portfolio, 9999px for ecom).
// - `pill`   : Forces a large radius (9999px) to create a pill shape, regardless of suite.

import clsx from "clsx";
import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";

export type ButtonVariant = "primary" | "urgency" | "secondary" | "icon";
export type ButtonShape = "rect" | "rounded" | "pill";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  shape?: ButtonShape;
  loading?: boolean;
  icon?: ReactNode;
  iconPosition?: "left" | "right";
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
    const isDisabled = disabled || loading;
    const content = children || title;

    const buttonClasses = clsx(
      "btn-base",
      {
        "btn-primary": variant === "primary",
        "btn-urgency": variant === "urgency",
        "btn-secondary": variant === "secondary",
        "btn-icon-only": variant === "icon",
        "w-full": fullWidth,
        "opacity-50 cursor-not-allowed pointer-events-none": isDisabled,
        "btn-shape-rect": shape === "rect",
        "btn-shape-rounded": shape === "rounded",
        "btn-shape-pill": shape === "pill",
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
        {loading ? (
          <span className="flex items-center gap-2">
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
            {!isIconOnly && content && <span>{content}</span>}
          </span>
        ) : (
          <span className="flex items-center gap-2">
            {!loading && icon && iconPosition === "left" && <span className="flex-shrink-0">{icon}</span>}
            {content && <span>{content}</span>}
            {!loading && icon && iconPosition === "right" && <span className="flex-shrink-0">{icon}</span>}
          </span>
        )}
      </button>
    );
  }
);

Button.displayName = "Button";
export default Button;
