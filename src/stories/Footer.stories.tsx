import type { Meta, StoryObj } from "@storybook/react";
import { Instagram, Twitter, Facebook } from "lucide-react";
import { Footer } from "../components/Footer";

const meta = {
  title: "Organisms/Footer",
  component: Footer,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof Footer>;

export default meta;
type Story = StoryObj<typeof meta>;

const mockLinks = [
  {
    title: "Shop",
    items: [
      { label: "Rings", href: "#" },
      { label: "Necklaces", href: "#" },
      { label: "Earrings", href: "#" },
      { label: "Bracelets", href: "#" },
    ],
  },
  {
    title: "Support",
    items: [
      { label: "FAQ", href: "#" },
      { label: "Shipping & Returns", href: "#" },
      { label: "Care Guide", href: "#" },
      { label: "Contact Us", href: "#" },
    ],
  },
];

const mockSocials = [
  { icon: <Instagram size={20} />, href: "#", label: "Instagram" },
  { icon: <Twitter size={20} />, href: "#", label: "Twitter" },
  { icon: <Facebook size={20} />, href: "#", label: "Facebook" },
];

export const Default: Story = {
  args: {
    logo: (
      <div
        style={{ fontSize: "1.5rem", fontWeight: "bold", color: "var(--brand-bg, var(--accent))" }}
      >
        AURORA
      </div>
    ),
    brandDescription:
      "Crafting eternal memories through sustainable and ethically sourced luxury jewelry.",
    linkGroups: mockLinks,
    socialLinks: mockSocials,
    showNewsletter: true,
    copyrightText: "© 2026 Aurora Jewelry. All rights reserved.",
  },
};
