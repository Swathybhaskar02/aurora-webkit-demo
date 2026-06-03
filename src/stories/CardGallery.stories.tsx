import type { Meta, StoryObj } from "@storybook/react";
import { Eye, ShoppingBag } from "lucide-react";
import React from "react";
import { BannerCard } from "../components/BannerCard";
import { Button } from "../components/Button";
import { CardGallery } from "../components/CardGallery";
import { CollectionCard } from "../components/CollectionCard";
import { ProductCard } from "../components/ProductCard";
import { SplitCardGallery } from "../components/SplitCardGallery";
import { ThemeProvider as WebkitThemeProvider } from "../components/ThemeProvider";

import auraDiamondPendantImg from "./assets/aura_diamond_pendant.png";
import bloomDropEarringsImg from "./assets/bloom_drop_earrings.png";
import collectionBanglesImg from "./assets/collections/trans/bangles.png";
import collectionChainsImg from "./assets/collections/trans/chain.png";
import collectionEarringsImg from "./assets/collections/trans/earrings.png";
import collectionPendantsImg from "./assets/collections/trans/pendants.png";
import collectionRingsImg from "./assets/collections/trans/ring.png";
import collectionStudsImg from "./assets/collections/trans/stud.png";
import serenityBangleImg from "./assets/serenity_bangle.png";
import starlightEternityRingImg from "./assets/starlight_eternity_ring.png";
import empressRingImg from "./assets/the_empress_ring.png";
import vanguardChronoWatchImg from "./assets/vanguard_chrono_watch.png";

const meta: Meta<typeof CardGallery> = {
  title: "components/layout/CardGallery",
  component: CardGallery,
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;
type Story = StoryObj<typeof CardGallery>;

// Mock data
const mockProducts = [
  {
    title: "The Empress Ring",
    subtitle: "18k Yellow Gold, 1.5ct Solitaire",
    price: "$4,500",
    imageUrl: empressRingImg,
    badgeText: "Best Seller",
    counterText: 12,
  },
  {
    title: "Bloom Drop Earrings",
    subtitle: "Rose Gold, Floral Diamond Clusters",
    price: "$3,200",
    imageUrl: bloomDropEarringsImg,
    badgeText: "Price Lock",
    counterText: 8,
  },
  {
    title: "Serenity Bangle",
    subtitle: "White Gold, Detailed Mesh Overlay",
    price: "$2,800",
    imageUrl: serenityBangleImg,
  },
  {
    title: "Aura Diamond Pendant",
    subtitle: "Platinum, Pear-cut Centered Solitaire",
    price: "$5,100",
    imageUrl: auraDiamondPendantImg,
    badgeText: "New Arrival",
  },
  {
    title: "Starlight Eternity Ring",
    subtitle: "Platinum, Emerald-cut Pave Band",
    price: "$6,200",
    imageUrl: starlightEternityRingImg,
    counterText: 15,
  },
  {
    title: "Vanguard Chrono Watch",
    subtitle: "Obsidian Bezel, Gold Dial accents",
    price: "$8,900",
    imageUrl: vanguardChronoWatchImg,
  },
];

const themes = [
  { suite: "ecom" as const, theme: "warm" as const, label: "Warm Theme (E-Commerce)" },
  { suite: "ecom" as const, theme: "onyx" as const, label: "Onyx Theme (E-Commerce)" },
  { suite: "portfolio" as const, theme: "ivory" as const, label: "Ivory Theme (Portfolio)" },
  { suite: "portfolio" as const, theme: "frosty" as const, label: "Frosty Theme (Portfolio)" },
];

export const StandardGrid: Story = {
  render: () => (
    <div className="space-y-12 p-8 max-w-7xl mx-auto" style={{ fontFamily: "Outfit, sans-serif" }}>
      <div style={{ textAlign: "center", marginBottom: "2rem" }}>
        <h1 style={{ fontSize: "2rem", fontWeight: 700, color: "#1e293b", margin: 0 }}>
          CardGallery - Standard Grid
        </h1>
        <p style={{ color: "#64748b", margin: "0.5rem 0 0 0" }}>
          Intelligent grid mapping across themes and suites.
        </p>
      </div>

      {themes.map(({ suite, theme, label }) => (
        <div
          key={`${suite}-${theme}`}
          style={{
            border: "1px solid #e2e8f0",
            borderRadius: "1rem",
            overflow: "hidden",
            marginBottom: "3rem",
          }}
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
              {label}
            </h3>
          </div>

          <WebkitThemeProvider suite={suite} theme={theme}>
            <div style={{ padding: "3rem 2rem" }}>
              <CardGallery
                layout="grid"
                columns={{ sm: 1, md: 2, lg: 3 }}
                title="Curated Masterpieces"
                subtitle="Hand-finished luxury jewelry items crafted from the finest materials."
              >
                {mockProducts.slice(0, 3).map((prod, idx) => (
                  <ProductCard
                    key={idx}
                    title={prod.title}
                    subtitle={prod.subtitle}
                    price={prod.price}
                    imageUrl={prod.imageUrl}
                    badgeText={prod.badgeText}
                    counterText={prod.counterText}
                    actionOverlay={
                      <div style={{ display: "flex", gap: "0.5rem" }}>
                        <Button variant="primary" shape="rounded" icon={<ShoppingBag size={14} />}>
                          Buy
                        </Button>
                        <Button variant="secondary" shape="rounded" icon={<Eye size={14} />}>
                          View
                        </Button>
                      </div>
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
  ),
};

export const BentoLayout: Story = {
  render: () => (
    <div className="space-y-12 p-8 max-w-7xl mx-auto" style={{ fontFamily: "Outfit, sans-serif" }}>
      <div style={{ textAlign: "center", marginBottom: "2rem" }}>
        <h1 style={{ fontSize: "2rem", fontWeight: 700, color: "#1e293b", margin: 0 }}>
          CardGallery - Bento Layout
        </h1>
        <p style={{ color: "#64748b", margin: "0.5rem 0 0 0" }}>
          Asymmetric 4-card grid for "Shop by Occasion" layouts. First card spans 2 rows.
        </p>
      </div>

      {themes.slice(0, 2).map(({ suite, theme, label }) => (
        <div
          key={`${suite}-${theme}`}
          style={{
            border: "1px solid #e2e8f0",
            borderRadius: "1rem",
            overflow: "hidden",
            marginBottom: "3rem",
          }}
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
              {label}
            </h3>
          </div>

          <WebkitThemeProvider suite={suite} theme={theme}>
            <div style={{ padding: "3rem 2rem" }}>
              <CardGallery
                layout="bento"
                gap="xs"
                title="Shop by Occasion"
                subtitle="Find the perfect piece for your special moments."
              >
                <BannerCard
                  variant="hero"
                  compact
                  title="Bridal Perfection"
                  description="The ultimate collection for your big day."
                  actionButton={<Button variant="link">Shop Bridal</Button>}
                  imageUrl={empressRingImg}
                />
                <BannerCard
                  variant="hero"
                  compact
                  title="Party Wear"
                  description="Stand out with our modern Italian statement pieces."
                  actionButton={<Button variant="link">Shop Party</Button>}
                  imageUrl={auraDiamondPendantImg}
                />
                <BannerCard
                  variant="hero"
                  compact
                  title="Daily Wear"
                  description="Lightweight elegance for your everyday luxury."
                  actionButton={<Button variant="link">Shop Daily</Button>}
                  imageUrl={serenityBangleImg}
                />
                <BannerCard
                  variant="hero"
                  compact
                  title="Gifting"
                  description="Thoughtful treasures for your loved ones."
                  actionButton={<Button variant="link">Shop Gifts</Button>}
                  imageUrl={bloomDropEarringsImg}
                />
              </CardGallery>
            </div>
          </WebkitThemeProvider>
        </div>
      ))}
    </div>
  ),
};

export const SplitLuxuryShowcase: Story = {
  render: () => {
    const splitCollections = [
      { title: "Featured Rings", imageUrl: collectionRingsImg },
      { title: "Featured Earrings", imageUrl: collectionEarringsImg },
      { title: "Featured Bangles", imageUrl: collectionBanglesImg },
      { title: "Featured Ringles", imageUrl: collectionPendantsImg },
      { title: "Bespoke Studs", imageUrl: collectionStudsImg },
      { title: "Curated Chains", imageUrl: collectionChainsImg },
    ];

    const splitProducts = [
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
        subtitle: "22k gold, flower clusters",
        price: "$2,800",
        imageUrl: bloomDropEarringsImg,
        counterText: 10,
      },
      {
        title: "Serenity Bangle",
        subtitle: "22k gold, diamond filigree",
        price: "$3,200",
        imageUrl: serenityBangleImg,
        counterText: "09",
      },
      {
        title: "Aura Diamond Pendant",
        subtitle: "Platinum, Pear-cut Solitaire",
        price: "$5,100",
        imageUrl: auraDiamondPendantImg,
        badgeText: "Price Lock Enabled",
        counterText: 8,
      },
      {
        title: "Starlight Eternity Ring",
        subtitle: "Platinum, Pave Band",
        price: "$6,200",
        imageUrl: starlightEternityRingImg,
        counterText: 12,
      },
      {
        title: "Vanguard Chrono Watch",
        subtitle: "Obsidian Bezel, Gold accents",
        price: "$8,900",
        imageUrl: vanguardChronoWatchImg,
      },
    ];

    return (
      <SplitCardGallery
        title="Split Luxury Gallery"
        subtitle="A premium side-by-side presentation of collections and products with dynamic reflection effects."
        leftTitle="Curated Collections"
        rightTitle="Fine Jewelry Pieces"
        leftColumns={{ sm: 1, md: 1, lg: 2, xl: 3, xxl: 3 }}
        rightColumns={{ sm: 1, md: 2, lg: 2, xl: 2, xxl: 3 }}
        mobileLayout="carousel"
        enableReflection={true}
        leftChildren={splitCollections.map((col, idx) => (
          <CollectionCard
            key={idx}
            title={col.title}
            imageUrl={col.imageUrl}
            frameVariant="raw"
            href="#"
          />
        ))}
        rightChildren={splitProducts.map((prod, idx) => (
          <ProductCard
            key={idx}
            title={prod.title}
            subtitle={prod.subtitle}
            price={prod.price}
            imageUrl={prod.imageUrl}
            badgeText={prod.badgeText}
            counterText={prod.counterText}
            actionOverlay={
              <Button variant="primary" shape="rounded" icon={<ShoppingBag size={14} />}>
                Add
              </Button>
            }
            href="#"
          />
        ))}
      />
    );
  },
};
