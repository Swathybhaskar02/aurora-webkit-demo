import type { Meta, StoryObj } from "@storybook/react";
import { ImageCarousel, ProductCarousel } from "../components/Carousel";
import { Skeleton } from "../components/Skeleton";

const meta = {
  title: "Molecules/Carousel",
  component: ImageCarousel,
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof ImageCarousel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ImageCarouselHero: Story = {
  args: {
    images: [
      {
        src: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?q=80&w=1200&auto=format&fit=crop",
        alt: "Hero 1",
      },
      {
        src: "https://images.unsplash.com/photo-1599643478524-fb66f4568e0b?q=80&w=1200&auto=format&fit=crop",
        alt: "Hero 2",
      },
      {
        src: "https://images.unsplash.com/photo-1605100804763-247f67b2548e?q=80&w=1200&auto=format&fit=crop",
        alt: "Hero 3",
      },
    ],
    autoPlayInterval: 3000,
  },
  render: args => (
    <div style={{ width: "100%", height: "400px", borderRadius: "1rem", overflow: "hidden" }}>
      <ImageCarousel {...args} />
    </div>
  ),
};

export const ProductSnapCarousel: Story = {
  args: { images: [] },
  render: () => (
    <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "2rem 0" }}>
      <ProductCarousel>
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            style={{
              border: "1px solid var(--border)",
              borderRadius: "1rem",
              padding: "1rem",
              height: "300px",
              display: "flex",
              flexDirection: "column",
              gap: "1rem",
            }}
          >
            <Skeleton height="70%" />
            <Skeleton height="20px" width="80%" />
            <Skeleton height="16px" width="40%" />
          </div>
        ))}
      </ProductCarousel>
    </div>
  ),
};
