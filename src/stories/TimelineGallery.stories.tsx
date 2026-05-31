import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "../components/Button";
import { CenterBannerGallery } from "../components/CenterBannerGallery";

import { TimelineGallery } from "../components/TimelineGallery";

const meta = {
  title: "Organisms/TimelineGallery",
  component: TimelineGallery,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof TimelineGallery>;

export default meta;
type Story = StoryObj<typeof meta>;

// Mock data for CenterBannerGallery
const mockCollection1 = {
  title: "The Solstice Line",
  description: "Bathing in eternal light. Discover the new summer assortment.",
  imageUrl:
    "https://images.unsplash.com/photo-1599643478524-fb66f4568e0b?q=80&w=600&auto=format&fit=crop",
  href: "#",
  actionButton: <Button variant="primary">Explore</Button>,
};

const mockProducts1 = [
  {
    id: 1,
    title: "Sunflare Ring",
    subtitle: "18KT Gold",
    price: "$1,200",
    imageUrl:
      "https://images.unsplash.com/photo-1605100804763-247f67b2548e?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "Eclipse Pendant",
    subtitle: "Diamond",
    price: "$950",
    imageUrl:
      "https://images.unsplash.com/photo-1599643477877-530e55139045?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "Dawn Earrings",
    subtitle: "22KT Gold",
    price: "$1,100",
    imageUrl:
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: 4,
    title: "Dusk Bracelet",
    subtitle: "Silver",
    price: "$1,450",
    imageUrl:
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: 5,
    title: "Twilight Necklace",
    subtitle: "Rose Gold",
    price: "$1,850",
    imageUrl:
      "https://images.unsplash.com/photo-1599643478524-fb66f4568e0b?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: 6,
    title: "Zenith Brooch",
    subtitle: "Sapphire",
    price: "$2,200",
    imageUrl:
      "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: 7,
    title: "Nova Anklet",
    subtitle: "Platinum",
    price: "$750",
    imageUrl:
      "https://images.unsplash.com/photo-1515562141207-7a8ea4114e17?q=80&w=400&auto=format&fit=crop",
  },
];

const mockCollection2 = {
  title: "Midnight Collection",
  description: "Elegance that shines in the dark. Premium cut diamonds.",
  imageUrl:
    "https://images.unsplash.com/photo-1515562141207-7a8ea4114e17?q=80&w=600&auto=format&fit=crop",
  href: "#",
  actionButton: <Button variant="primary">Shop Now</Button>,
};

const mockNodes = [
  {
    id: "solstice",
    label: "Solstice",
    content: (
      <div style={{ maxWidth: "1200px", margin: "0 auto", width: "100%" }}>
        <CenterBannerGallery
          title="Summer Solstice"
          subtitle="Warm 18KT Gold"
          collection={mockCollection1}
          products={mockProducts1}
        />
      </div>
    ),
  },
  {
    id: "midnight",
    label: "Midnight",
    content: (
      <div style={{ maxWidth: "1200px", margin: "0 auto", width: "100%" }}>
        <CenterBannerGallery
          title="Midnight Elegance"
          subtitle="Brilliant Diamonds"
          collection={mockCollection2}
          products={mockProducts1.map(p => ({ ...p, id: p.id + 10, title: `${p.title} (Dark)` }))}
        />
      </div>
    ),
  },
  {
    id: "heritage",
    label: "Heritage",
    content: (
      <div style={{ maxWidth: "1200px", margin: "0 auto", width: "100%", textAlign: "center" }}>
        <h2 style={{ fontSize: "3rem", marginBottom: "1rem" }}>Heritage Collection</h2>
        <p style={{ color: "var(--foreground-muted)" }}>
          Classic designs passed down through generations.
        </p>
        <div style={{ marginTop: "4rem" }}>
          <Button variant="secondary">View All History</Button>
        </div>
      </div>
    ),
  },
];

export const DefaultWithCenterBanner: Story = {
  args: {
    nodes: mockNodes,
  },
  render: args => (
    <>
      <div
        style={{ minHeight: "100vh", background: "var(--background)", color: "var(--foreground)" }}
      >
        <div
          style={{
            height: "100vh",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "4rem 2rem",
            textAlign: "center"
          }}
        >
          <h1 style={{ fontSize: "2rem", marginBottom: "1rem" }}>Scroll Down</h1>
          <p style={{ color: "var(--foreground-muted)" }}>
            The timeline gallery maps vertical scroll to horizontal panning. It uses natural scrolling without forced snap points for maximum fluidity.
          </p>
        </div>
        <TimelineGallery {...args} />
        <div
          style={{
            height: "100vh",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "10rem 2rem",
            textAlign: "center"
          }}
        >
          <h1 style={{ fontSize: "2rem" }}>End of Gallery</h1>
        </div>
      </div>
    </>
  ),
};
