import type { Meta, StoryObj } from "@storybook/react";
import { Image } from "../components/Image";

const meta = {
  title: "Atoms/Image",
  component: Image,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    aspectRatio: {
      control: "radio",
      options: ["auto", "square", "video", "portrait"],
    },
    src: { control: "text" },
    alt: { control: "text" },
    fallbackSkeleton: { control: "boolean" },
  },
} satisfies Meta<typeof Image>;

export default meta;
type Story = StoryObj<typeof meta>;

// We use unoptimized=true for Storybook since we don't have a Next.js server running
export const Default: Story = {
  args: {
    src: "https://images.unsplash.com/photo-1599643478524-fb66f4568e0b?q=80&w=600&auto=format&fit=crop",
    alt: "Diamond Ring",
    unoptimized: true,
  },
  render: args => (
    <div style={{ width: "300px", height: "400px", borderRadius: "1rem", overflow: "hidden" }}>
      <Image {...args} />
    </div>
  ),
};

export const SquareAspect: Story = {
  args: {
    src: "https://images.unsplash.com/photo-1599643478524-fb66f4568e0b?q=80&w=600&auto=format&fit=crop",
    alt: "Diamond Ring",
    aspectRatio: "square",
    unoptimized: true,
  },
  render: args => (
    <div style={{ width: "300px", borderRadius: "1rem", overflow: "hidden" }}>
      <Image {...args} />
    </div>
  ),
};

export const BrokenLinkError: Story = {
  args: {
    src: "https://images.unsplash.com/invalid-image.jpg",
    alt: "Broken Link",
    unoptimized: true,
  },
  render: args => (
    <div style={{ width: "300px", height: "300px", borderRadius: "1rem", overflow: "hidden" }}>
      <Image {...args} />
    </div>
  ),
};
