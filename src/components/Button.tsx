import { forwardRef, type ReactNode, type ButtonHTMLAttributes } from "react";
import clsx from "clsx";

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
        "rounded-none": shape === "rect",
        "rounded-[var(--btn-border-radius,0.375rem)]": shape === "rounded",
        "rounded-full": shape === "pill",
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
            {!isIconOnly && <span>Loading</span>}
          </span>
        ) : (
          <span className="flex items-center gap-2">
            {icon && iconPosition === "left" && <span className="flex-shrink-0">{icon}</span>}
            {content && <span>{content}</span>}
            {icon && iconPosition === "right" && <span className="flex-shrink-0">{icon}</span>}
          </span>
        )}
      </button>
    );
  }
);

Button.displayName = "Button";
export default Button;
