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
}

export const TrichyGold: FC<TrichyGoldProps> = ({
  width = 140,
  height = 77,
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
}) => {
  return (
    <svg
      viewBox="0 0 400 220"
      width={width}
      height={height}
      style={{
        transition,
        backgroundColor,
        borderRadius,
        userSelect: "none",
        WebkitUserSelect: "none",
      }}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="brandGoldGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={gradientStart} />
          <stop offset="40%" stopColor={gradientMid} />
          <stop offset="100%" stopColor={gradientEnd} />
        </linearGradient>
      </defs>
      
      <text
        x="200"
        y="80"
        fontFamily={fontFamily}
        fontSize="72"
        fontWeight="bold"
        fill="url(#brandGoldGradient)"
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
        fill="url(#brandGoldGradient)"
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
        fill="url(#brandGoldGradient)"
        textAnchor="middle"
        letterSpacing="2"
        style={{ filter: "drop-shadow(2px 2px 3px rgba(0,0,0,0.5))", pointerEvents: "none" }}
      >
        {taglineText}
      </text>
    </svg>
  );
};
