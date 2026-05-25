import type { Meta, StoryObj } from "@storybook/react";
import { BannerCard } from "../components/BannerCard";
import { Button } from "../components/Button";
import { ThemeProvider } from "../components/ThemeProvider";
import React from "react";

const meta: Meta<typeof BannerCard> = {
  title: "components/common/BannerCard",
  component: BannerCard,
  parameters: {
    layout: "padded",
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "2rem" }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof BannerCard>;

export const HeroVariant: Story = {
  args: {
    variant: "hero",
    title: "The Solstice Collection",
    description:
      "Embrace the celestial beauty of our newest high-jewelry line. Hand-crafted pieces that capture the fleeting magic of twilight, featuring responsibly sourced diamonds and rich 18k gold.",
    imageUrl: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&q=80&w=2000",
    actionButton: <Button variant="primary">Explore Collection</Button>,
  },
};

export const SplitVariant: Story = {
  args: {
    variant: "split",
    title: "Signature Fragrances",
    description:
      "Discover the essence of Aurora. A curated selection of ambient scents designed to transform your space into a sanctuary of peace and modern luxury.",
    imageUrl: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=1000",
    actionButton: <Button variant="secondary">Discover Scents</Button>,
  },
};

export const PromoVariant: Story = {
  args: {
    variant: "promo",
    title: "Join the Inner Circle",
    description: "Sign up for exclusive early access to our limited-edition releases and private events.",
    actionButton: <Button variant="urgency">Sign Up Now</Button>,
  },
};

export const ClickableBannerWithoutButton: Story = {
  args: {
    variant: "hero",
    title: "Click Anywhere to Enter",
    description: "This entire banner acts as a giant link because no specific actionButton was passed.",
    imageUrl: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&q=80&w=2000",
    href: "/enter",
  },
};

export const MobileResponsiveHero: Story = {
  args: {
    ...HeroVariant.args,
  },
  parameters: {
    viewport: {
      defaultViewport: "mobile1",
    },
  },
};

export const MobileResponsiveSplit: Story = {
  args: {
    ...SplitVariant.args,
  },
  parameters: {
    viewport: {
      defaultViewport: "mobile1",
    },
  },
};
