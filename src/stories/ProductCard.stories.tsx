import type { Meta, StoryObj } from "@storybook/react";
import { ShoppingBag } from "lucide-react";
import React from "react";
import { Button } from "../components/Button";
import { CardGallery } from "../components/CardGallery";
import { ProductCard } from "../components/ProductCard";
import { ThemeProvider as WebkitThemeProvider } from "../components/ThemeProvider";

import bloomDropEarringsImg from "./assets/bloom_drop_earrings.png";
import serenityBangleImg from "./assets/serenity_bangle.png";
import empressRingImg from "./assets/the_empress_ring.png";
const meta: Meta<typeof ProductCard> = {
  title: "components/common/ProductCard",
  component: ProductCard,
  argTypes: {
    title: { control: "text" },
    subtitle: { control: "text" },
    price: { control: "text" },
    imageUrl: { control: "text" },
    badgeText: { control: "text" },
    counterText: { control: "text" },
  },
  args: {
    title: "The Empress Ring",
    subtitle: "22k gold, diamond clusters",
    price: "$4,500",
    imageUrl: empressRingImg,
    badgeText: "Price Lock Enabled",
    counterText: 10,
    href: "#",
  },
};

export default meta;
type Story = StoryObj<typeof ProductCard>;

const cardDecorator = (Story: React.ComponentType) => (
  <div style={{ maxWidth: "360px", margin: "0 auto" }}>
    <Story />
  </div>
);

export const Default: Story = {
  decorators: [cardDecorator],
  args: {
    badgeText: undefined,
    counterText: undefined,
  },
};

export const PriceLockLocked: Story = {
  decorators: [cardDecorator],
  args: {
    badgeText: "Price Lock Enabled",
    counterText: 10,
  },
};

export const WithActionOverlay: Story = {
  decorators: [cardDecorator],
  args: {
    badgeText: "Price Lock Enabled",
    counterText: 9,
    actionOverlay: (
      <Button variant="primary" shape="rounded" icon={<ShoppingBag size={16} />}>
        Add
      </Button>
    ),
  },
};

export const HorizontalLayout: Story = {
  decorators: [
    Story => (
      <div style={{ maxWidth: "420px", margin: "0 auto" }}>
        <Story />
      </div>
    ),
  ],
  args: {
    layout: "horizontal",
    badgeText: "Price Lock Bulckaż",
    counterText: undefined,
  },
};

export const Gallery: Story = {
  render: () => {
    const products = [
      {
        title: "The Empress Ring",
        subtitle: "22k gold, diamond clusters",
        price: "$4,500",
        imageUrl: empressRingImg,
        badgeText: "Price Lock Enabled",
        counterText: 10,
      },
      {
        title: "Bloom Drop Earrings",
        subtitle: "22k fine gold, cluster studs",
        price: "$2,800",
        imageUrl: bloomDropEarringsImg,
        badgeText: undefined,
        counterText: 10,
      },
      {
        title: "Serenity Bangle",
        subtitle: "22k detailed mesh design",
        price: "$3,200",
        imageUrl: serenityBangleImg,
        badgeText: undefined,
        counterText: 9,
      },
    ];

    const suitesAndThemes = [
      {
        suite: "ecom" as const,
        theme: "warm" as const,
        name: "Warm Theme (E-Commerce)",
      },
      {
        suite: "ecom" as const,
        theme: "onyx" as const,
        name: "Onyx Theme (E-Commerce)",
      },
      {
        suite: "portfolio" as const,
        theme: "ivory" as const,
        name: "Ivory Theme (Portfolio)",
      },
      {
        suite: "portfolio" as const,
        theme: "frosty" as const,
        name: "Frosty Theme (Portfolio)",
      },
    ];

    return (
      <div className="space-y-12 p-6 max-w-7xl mx-auto">
        <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
          <h2 style={{ fontSize: "1.875rem", fontWeight: 800, color: "#0f172a" }}>
            Product Card Showcase
          </h2>
          <p style={{ marginTop: "0.5rem", fontSize: "0.875rem", color: "#64748b" }}>
            Luxury product cards adapting dynamically to themes, showing overlays on hover.
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "3rem" }}>
          {suitesAndThemes.map(({ suite, theme, name }) => (
            <div
              key={`${suite}-${theme}`}
              style={{ border: "1px solid #e2e8f0", borderRadius: "1rem", overflow: "hidden" }}
            >
              <div
                style={{
                  padding: "1rem 1.5rem",
                  background: "#f8fafc",
                  borderBottom: "1px solid #e2e8f0",
                }}
              >
                <span
                  style={{
                    fontSize: "0.75rem",
                    fontWeight: "bold",
                    textTransform: "uppercase",
                    color: "#475569",
                  }}
                >
                  {suite.toUpperCase()} Suite
                </span>
                <h3
                  style={{
                    fontSize: "1.125rem",
                    fontWeight: "bold",
                    color: "#0f172a",
                    marginTop: "0.25rem",
                  }}
                >
                  {name}
                </h3>
              </div>
              <WebkitThemeProvider suite={suite} theme={theme}>
                <div style={{ padding: "3rem 2rem", minHeight: "auto" }}>
                  <CardGallery
                    layout="grid"
                    columns={{ sm: 1, md: 2, lg: 3 }}
                    title="Exquisite Pieces"
                    subtitle="Explore our finely crafted rings, earrings, and bangles."
                  >
                    {products.map((prod, idx) => (
                      <ProductCard
                        key={idx}
                        title={prod.title}
                        subtitle={prod.subtitle}
                        price={prod.price}
                        imageUrl={prod.imageUrl}
                        badgeText={prod.badgeText}
                        counterText={prod.counterText}
                        actionOverlay={
                          <Button
                            variant="urgency"
                            shape="rounded"
                            icon={<ShoppingBag size={14} />}
                          >
                            Add
                          </Button>
                        }
                        href="#"
                      />
                    ))}
                  </CardGallery>
                </div>
              </WebkitThemeProvider>
            </div>
          ))}
        </div>
      </div>
    );
  },
};
