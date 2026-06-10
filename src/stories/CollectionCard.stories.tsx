import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { CardGallery } from "../components/CardGallery";
import { CollectionCard } from "../components/CollectionCard";
import { ThemeProvider as WebkitThemeProvider } from "../components/ThemeProvider";

import collectionBanglesImg from "./assets/collections/trans/bangles.png";
import collectionEarringsImg from "./assets/collections/trans/earrings.png";
import collectionRingsImg from "./assets/collections/trans/ring.png";

const meta: Meta<typeof CollectionCard> = {
  title: "components/common/CollectionCard",
  component: CollectionCard,
  argTypes: {
    title: { control: "text" },
    imageUrl: { control: "text" },
    imageAlt: { control: "text" },
    href: { control: "text" },
    frameVariant: {
      control: "select",
      options: ["dome", "circle", "square", "raw"],
    },
  },
  args: {
    title: "Featured Rings",
    imageUrl: collectionRingsImg,
    imageAlt: "Luxury Gold Diamond Ring",
    href: "#",
    frameVariant: "raw",
  },
};

export default meta;
type Story = StoryObj<typeof CollectionCard>;

export const Default: Story = {
  args: {
    title: "Featured Rings",
  },
};

export const DomeFrame: Story = {
  args: {
    title: "Featured Earrings",
    imageUrl: collectionEarringsImg,
    frameVariant: "dome",
  },
};

export const CircleFrame: Story = {
  args: {
    title: "Featured Bangles",
    imageUrl: collectionBanglesImg,
    frameVariant: "circle",
  },
};

export const MobileVerticalLayout: Story = {
  parameters: {
    viewport: {
      defaultViewport: "mobile1",
    },
    docs: {
      description: {
        story: "On mobile viewports (< 768px), CollectionCards switch to a vertical layout with title on top and image below. Dome frames render with contained images.",
      },
    },
  },
  render: () => (
    <WebkitThemeProvider suite="ecom" theme="warm">
      <div style={{ padding: "1rem", maxWidth: "400px" }}>
        <CardGallery layout="grid" columns={{ sm: 2, md: 2 }} gap="xs">
          <CollectionCard
            title="Temple Jewellery"
            imageUrl={collectionRingsImg}
            frameVariant="dome"
            href="#"
          />
          <CollectionCard
            title="Turkish Jewellery"
            imageUrl={collectionEarringsImg}
            frameVariant="dome"
            href="#"
          />
          <CollectionCard
            title="Bridal Collection"
            imageUrl={collectionBanglesImg}
            frameVariant="dome"
            href="#"
          />
          <CollectionCard
            title="Kerala Designs"
            imageUrl={collectionRingsImg}
            frameVariant="dome"
            href="#"
          />
        </CardGallery>
      </div>
    </WebkitThemeProvider>
  ),
};

export const Gallery: Story = {
  render: () => {
    const collections = [
      {
        title: "Featured Rings",
        imageUrl: collectionRingsImg,
        frameVariant: "raw" as const,
      },
      {
        title: "Featured Earrings",
        imageUrl: collectionEarringsImg,
        frameVariant: "raw" as const,
      },
      {
        title: "Featured Bangles",
        imageUrl: collectionBanglesImg,
        frameVariant: "raw" as const,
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
      <div
        className="space-y-12 p-6 max-w-7xl mx-auto"
        style={{ fontFamily: "Outfit, sans-serif" }}
      >
        <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
          <h2 style={{ fontSize: "1.875rem", fontWeight: 800, color: "#0f172a" }}>
            Collection Card Showcase
          </h2>
          <p style={{ marginTop: "0.5rem", fontSize: "0.875rem", color: "#64748b" }}>
            Luxury collection grid items adapting dynamically to themes and suites.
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
                    layout="asymmetric"
                    title="Curated Collections"
                    subtitle="Explore our signature collections arranged in a sophisticated staggered layout."
                  >
                    {collections.map((col, idx) => (
                      <CollectionCard
                        key={idx}
                        title={col.title}
                        imageUrl={col.imageUrl}
                        frameVariant={col.frameVariant}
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
