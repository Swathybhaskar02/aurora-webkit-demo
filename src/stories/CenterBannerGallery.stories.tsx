import type { Meta, StoryObj } from "@storybook/react";
import { ShoppingBag } from "lucide-react";
import React from "react";
import { Button } from "../components/Button";
import { CenterBannerGallery } from "../components/CenterBannerGallery";

// Local high-end cohesive jewelry photography assets
import auraDiamondPendantImg from "./assets/aura_diamond_pendant.png";
import bloomDropEarringsImg from "./assets/bloom_drop_earrings.png";
import collectionRingsImg from "./assets/collections/trans/ring.png";
import serenityBangleImg from "./assets/serenity_bangle.png";
import starlightEternityRingImg from "./assets/starlight_eternity_ring.png";
import empressRingImg from "./assets/the_empress_ring.png";
import vanguardChronoWatchImg from "./assets/vanguard_chrono_watch.png";

const meta: Meta<typeof CenterBannerGallery> = {
  title: "components/layout/CenterBannerGallery",
  component: CenterBannerGallery,
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;
type Story = StoryObj<typeof CenterBannerGallery>;

const mockCollection = {
  title: "Featured Rings Collection",
  description:
    "By an atration from inspiration of premium smilloreries, nennsorre and focuscon the clustion of keapultanls lagiriling in a gord amion linewand.",
  imageUrl: collectionRingsImg, // using ring as the central banner
  actionButton: (
    <Button variant="primary" shape="rounded" icon={<ShoppingBag size={14} />}>
      Shop Collection
    </Button>
  ),
};

const mockProducts = [
  {
    id: 1,
    title: "The Empress Ring",
    subtitle: "14k gold, diamond cluster",
    price: "$4,500",
    imageUrl: empressRingImg,
    badgeText: "Price Lock",
  },
  {
    id: 2,
    title: "Vanguard Chrono Watch",
    subtitle: "Obsidian Jewel, Gold accents",
    price: "$8,900",
    imageUrl: vanguardChronoWatchImg,
  },
  {
    id: 3,
    title: "Bloom Drop Earrings",
    subtitle: "14k gold, Flower clusters",
    price: "$2,800",
    imageUrl: bloomDropEarringsImg,
    counterText: 10,
  },
  {
    id: 4,
    title: "Serenity Bangle",
    subtitle: "14k gold, diamond fig ct",
    price: "$3,200",
    imageUrl: serenityBangleImg,
  },
  {
    id: 5,
    title: "Aura Diamond Pendant",
    subtitle: "Platinum, Peauour Solnaire",
    price: "$3,300",
    imageUrl: auraDiamondPendantImg,
  },
  {
    id: 6,
    title: "Starlight Eternity Ring",
    subtitle: "Platinum, Pace Banil",
    price: "$6,200",
    imageUrl: starlightEternityRingImg,
    counterText: 12,
  },
  {
    id: 7,
    title: "Royal Crown Ring",
    subtitle: "18k gold, Ruby centerpiece",
    price: "$5,400",
    imageUrl: collectionRingsImg,
  },
];

export const HeroGallery: Story = {
  render: () => (
    <div
      className="p-4 md:p-8 max-w-[1400px] mx-auto min-h-screen"
      style={{ fontFamily: "Outfit, sans-serif" }}
    >
      <CenterBannerGallery collection={mockCollection} products={mockProducts} />
    </div>
  ),
};
