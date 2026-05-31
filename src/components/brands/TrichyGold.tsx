import React, { FC } from "react";

export interface TrichyGoldProps {
  /** Width of the logo in pixels or string (e.g., '100%') */
  width?: number | string;
  /** Height of the logo in pixels or string */
  height?: number | string;
  /** Background color of the logo box */
  backgroundColor?: string;
  /** Border radius of the logo box */
  borderRadius?: string | number;
  /** Primary text string (top) */
  primaryText?: string;
  /** Secondary text string (middle) */
  secondaryText?: string;
  /** Tagline text string (bottom) */
  taglineText?: string;
  /** Gradient start color (top) */
  gradientStart?: string;
  /** Gradient middle color */
  gradientMid?: string;
  /** Gradient end color (bottom) */
  gradientEnd?: string;
  /** Font family used for all text */
  fontFamily?: string;
  /** Transition property for dynamic resizing */
  transition?: string;
  /** Logo variant: 'full' (default rectangle layout) or 'icon' (compact square monogram) */
  variant?: "full" | "icon";
}

export const TrichyGold: FC<TrichyGoldProps> = ({
  width,
  height,
  backgroundColor = "var(--brand-bg, #692288)",
  borderRadius = "10px",
  primaryText = "TRICHY",
  secondaryText = "GOLD",
  taglineText = "WE DELIVER RICHNESS",
  gradientStart = "var(--brand-gold-light, #FDE48F)",
  gradientMid = "var(--brand-gold-mid, #E5BE4A)",
  gradientEnd = "var(--brand-gold-dark, #C8972D)",
  fontFamily = "var(--font-family-theme, 'Georgia, serif')",
  transition = "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
  variant = "full",
}) => {
  const isIcon = variant === "icon";
  const defaultWidth = isIcon ? 50 : 140;
  const defaultHeight = isIcon ? 50 : 77;
  const actualWidth = width !== undefined ? width : defaultWidth;
  const actualHeight = height !== undefined ? height : defaultHeight;

  // Use variant-unique gradient IDs to prevent browsers from dropping
  // gradient rendering when one of the logo instances (like full version on mobile) is hidden (display: none)
  const gradientId = `brandGoldGradient-${variant}`;

  return (
    <svg
      viewBox={isIcon ? "0 0 220 220" : "0 0 400 220"}
      width={actualWidth}
      height={actualHeight}
      style={{
        transition,
        backgroundColor,
        borderRadius: isIcon && borderRadius === "10px" ? "12px" : borderRadius,
        userSelect: "none",
        WebkitUserSelect: "none",
      }}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={gradientStart} />
          <stop offset="40%" stopColor={gradientMid} />
          <stop offset="100%" stopColor={gradientEnd} />
        </linearGradient>
      </defs>

      {isIcon ? (
        <text
          x="110"
          y="125"
          fontFamily={fontFamily}
          fontSize="110"
          fontWeight="bold"
          fill={`url(#${gradientId})`}
          textAnchor="middle"
          dominantBaseline="middle"
          style={{ filter: "drop-shadow(2px 3px 4px rgba(0,0,0,0.5))", pointerEvents: "none" }}
        >
          TG
        </text>
      ) : (
        <>
          <text
            x="200"
            y="80"
            fontFamily={fontFamily}
            fontSize="72"
            fontWeight="bold"
            fill={`url(#${gradientId})`}
            textAnchor="middle"
            style={{ filter: "drop-shadow(2px 3px 4px rgba(0,0,0,0.5))", pointerEvents: "none" }}
          >
            {primaryText}
          </text>

          <text
            x="200"
            y="155"
            fontFamily={fontFamily}
            fontSize="72"
            fontWeight="bold"
            fill={`url(#${gradientId})`}
            textAnchor="middle"
            style={{ filter: "drop-shadow(2px 3px 4px rgba(0,0,0,0.5))", pointerEvents: "none" }}
          >
            {secondaryText}
          </text>

          <text
            x="200"
            y="195"
            fontFamily={fontFamily}
            fontSize="22"
            fontWeight="bold"
            fill={`url(#${gradientId})`}
            textAnchor="middle"
            letterSpacing="2"
            style={{ filter: "drop-shadow(2px 2px 3px rgba(0,0,0,0.5))", pointerEvents: "none" }}
          >
            {taglineText}
          </text>
        </>
      )}
    </svg>
  );
};
export default TrichyGold;
