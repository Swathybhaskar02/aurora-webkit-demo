import type { Meta, StoryObj } from "@storybook/react";
import { ShoppingBag, ArrowRight, Star, Heart } from "lucide-react";
import React from "react";
import { Button } from "../components/Button";
import { ThemeProvider as WebkitThemeProvider } from "../components/ThemeProvider";

const meta: Meta<typeof Button> = {
  title: "components/common/button",
  component: Button,
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "urgency", "secondary", "icon", "link"],
    },
    shape: {
      control: "select",
      options: ["rect", "rounded", "pill"],
    },
    loading: {
      control: "boolean",
    },
    fullWidth: {
      control: "boolean",
    },
    disabled: {
      control: "boolean",
    },
    iconPosition: {
      control: "inline-radio",
      options: ["left", "right"],
    },
  },
  args: {
    variant: "primary",
    shape: "rounded",
    loading: false,
    fullWidth: false,
    disabled: false,
    children: "Button Text",
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Primary: Story = {
  args: {
    variant: "primary",
    children: "Primary Button",
  },
};

export const Urgency: Story = {
  args: {
    variant: "urgency",
    children: "Buy Now (Urgency)",
    icon: <ShoppingBag size={18} />,
    iconPosition: "left",
  },
};

export const Secondary: Story = {
  args: {
    variant: "secondary",
    children: "Secondary Action",
    icon: <ArrowRight size={18} />,
    iconPosition: "right",
  },
};

export const IconOnly: Story = {
  args: {
    variant: "icon",
    children: null,
    icon: <Heart size={18} />,
    "aria-label": "Add to favorites",
  },
};

export const Link: Story = {
  args: {
    variant: "link",
    children: "Shop Now",
  },
};

export const Loading: Story = {
  args: {
    variant: "primary",
    loading: true,
    children: "Saving changes",
  },
};

export const FullWidth: Story = {
  args: {
    variant: "primary",
    fullWidth: true,
    children: "Full Width Button",
  },
};

export const ButtonGallery: Story = {
  render: args => (
    <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
      <div>
        <h3
          style={{
            marginBottom: "1rem",
            opacity: 0.8,
            fontSize: "0.875rem",
            textTransform: "uppercase",
            letterSpacing: "0.05em",
          }}
        >
          Variants
        </h3>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", alignItems: "center" }}>
          <Button variant="primary" {...args}>
            Primary
          </Button>
          <Button variant="urgency" {...args}>
            Urgency
          </Button>
          <Button variant="secondary" {...args}>
            Secondary
          </Button>
          <Button variant="icon" icon={<Star size={18} />} {...args} />
          <Button variant="link" {...args}>
            Shop Now
          </Button>
        </div>
      </div>

      <div>
        <h3
          style={{
            marginBottom: "1rem",
            opacity: 0.8,
            fontSize: "0.875rem",
            textTransform: "uppercase",
            letterSpacing: "0.05em",
          }}
        >
          Shapes
        </h3>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", alignItems: "center" }}>
          <Button shape="rect" {...args}>
            Rectangular
          </Button>
          <Button shape="rounded" {...args}>
            Rounded (Default)
          </Button>
          <Button shape="pill" {...args}>
            Pill Shape
          </Button>
        </div>
      </div>

      <div>
        <h3
          style={{
            marginBottom: "1rem",
            opacity: 0.8,
            fontSize: "0.875rem",
            textTransform: "uppercase",
            letterSpacing: "0.05em",
          }}
        >
          Icons & Loading
        </h3>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", alignItems: "center" }}>
          <Button icon={<ShoppingBag size={18} />} iconPosition="left" {...args}>
            Shop Now
          </Button>
          <Button icon={<ArrowRight size={18} />} iconPosition="right" {...args}>
            Next Step
          </Button>
          <Button loading {...args}>
            Processing
          </Button>
          <Button disabled {...args}>
            Disabled
          </Button>
        </div>
      </div>
    </div>
  ),
};

export const AllVariantsAllThemes: Story = {
  render: () => {
    const suitesAndThemes = [
      {
        suite: "ecom" as const,
        theme: "warm" as const,
        name: "Warm (Luxury Nude)",
        desc: "E-Commerce default theme with soft, creamy colors.",
      },
      {
        suite: "ecom" as const,
        theme: "onyx" as const,
        name: "Onyx (Midnight Luxury)",
        desc: "E-Commerce dark theme with deep obsidian shades.",
      },
      {
        suite: "portfolio" as const,
        theme: "ivory" as const,
        name: "Ivory (Light Elegance)",
        desc: "Portfolio theme with clean, high-contrast layouts.",
      },
      {
        suite: "portfolio" as const,
        theme: "frosty" as const,
        name: "Frosty (Cool Ice)",
        desc: "Portfolio theme with fresh, cool-toned accents.",
      },
    ];

    return (
      <div
        className="all-variants-gallery-container w-full max-w-7xl mx-auto p-6 space-y-12 bg-slate-50 rounded-3xl"
        style={{ fontFamily: "Outfit, sans-serif" }}
      >
        <style>{`
          .all-variants-gallery-container .min-h-screen {
            min-height: auto !important;
          }
        `}</style>

        <div style={{ textAlign: "center", maxWidth: "42rem", margin: "0 auto 2.5rem" }}>
          <h2
            style={{
              fontSize: "1.875rem",
              fontWeight: 800,
              letterSpacing: "-0.025em",
              color: "#0f172a",
            }}
          >
            Aurora Design System
          </h2>
          <p style={{ marginTop: "0.5rem", fontSize: "0.875rem", color: "#64748b" }}>
            Button Component combinations across all Suites and exclusive Themes.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "2rem",
          }}
        >
          {suitesAndThemes.map(({ suite, theme, name, desc }) => (
            <div
              key={`${suite}-${theme}`}
              style={{
                border: "1px solid #e2e8f0",
                borderRadius: "1rem",
                overflow: "hidden",
                boxShadow: "0 1px 3px 0 rgba(0,0,0,0.1)",
                transition: "box-shadow 0.3s",
              }}
            >
              <WebkitThemeProvider suite={suite} theme={theme}>
                <div
                  style={{
                    padding: "2rem",
                    display: "flex",
                    flexDirection: "column",
                    gap: "2rem",
                    height: "100%",
                  }}
                >
                  <div style={{ borderBottom: "1px solid var(--border)", paddingBottom: "1rem" }}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "10px",
                          fontWeight: "bold",
                          textTransform: "uppercase",
                          letterSpacing: "0.05em",
                          color: "var(--foreground-secondary)",
                          padding: "2px 6px",
                          background: "var(--border)",
                          borderRadius: "4px",
                        }}
                      >
                        {suite === "ecom" ? "E-Commerce" : "Portfolio"}
                      </span>
                      <span style={{ fontSize: "0.75rem", color: "var(--foreground-muted)" }}>
                        {theme}
                      </span>
                    </div>
                    <h3
                      style={{
                        fontSize: "1.25rem",
                        fontWeight: "bold",
                        marginTop: "0.5rem",
                        color: "var(--foreground)",
                      }}
                    >
                      {name}
                    </h3>
                    <p
                      style={{
                        fontSize: "0.75rem",
                        color: "var(--foreground-secondary)",
                        marginTop: "0.25rem",
                      }}
                    >
                      {desc}
                    </p>
                  </div>

                  {/* Section: Variants */}
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                    <h4
                      style={{
                        fontSize: "0.75rem",
                        fontWeight: 600,
                        textTransform: "uppercase",
                        letterSpacing: "0.05em",
                        color: "var(--foreground-muted)",
                      }}
                    >
                      Variants
                    </h4>
                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "0.75rem",
                        alignItems: "center",
                      }}
                    >
                      <Button variant="primary" fullWidth={false}>
                        Primary
                      </Button>
                      <Button variant="urgency" fullWidth={false}>
                        Urgency
                      </Button>
                      <Button variant="secondary" fullWidth={false}>
                        Secondary
                      </Button>
                      <Button
                        variant="icon"
                        icon={<Heart size={16} />}
                        aria-label="Favorite"
                        fullWidth={false}
                      />
                    </div>
                  </div>

                  {/* Section: Shapes */}
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                    <h4
                      style={{
                        fontSize: "0.75rem",
                        fontWeight: 600,
                        textTransform: "uppercase",
                        letterSpacing: "0.05em",
                        color: "var(--foreground-muted)",
                      }}
                    >
                      Shapes (Primary)
                    </h4>
                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "0.75rem",
                        alignItems: "center",
                      }}
                    >
                      <Button variant="primary" shape="rect" fullWidth={false}>
                        Rectangular
                      </Button>
                      <Button variant="primary" shape="rounded" fullWidth={false}>
                        Rounded
                      </Button>
                      <Button variant="primary" shape="pill" fullWidth={false}>
                        Pill
                      </Button>
                    </div>
                  </div>

                  {/* Section: Icons & States */}
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                    <h4
                      style={{
                        fontSize: "0.75rem",
                        fontWeight: 600,
                        textTransform: "uppercase",
                        letterSpacing: "0.05em",
                        color: "var(--foreground-muted)",
                      }}
                    >
                      Icons & States
                    </h4>
                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "0.75rem",
                        alignItems: "center",
                      }}
                    >
                      <Button
                        variant="urgency"
                        icon={<ShoppingBag size={16} />}
                        iconPosition="left"
                        fullWidth={false}
                      >
                        Shop Now
                      </Button>
                      <Button
                        variant="secondary"
                        icon={<ArrowRight size={16} />}
                        iconPosition="right"
                        fullWidth={false}
                      >
                        Next Step
                      </Button>
                      <Button variant="primary" loading={true} fullWidth={false}>
                        Loading
                      </Button>
                      <Button variant="primary" disabled={true} fullWidth={false}>
                        Disabled
                      </Button>
                    </div>
                  </div>
                </div>
              </WebkitThemeProvider>
            </div>
          ))}
        </div>
      </div>
    );
  },
};
