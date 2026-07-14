import type { Meta, StoryObj } from "@storybook/react";
import { ImageSpecSheet } from "../components/ImageSpecSheet";

const meta: Meta<typeof ImageSpecSheet> = {
  title: "Docs/Image Spec Sheet",
  component: ImageSpecSheet,
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

/** Full-width wireframe with every container's desktop + mobile dimensions. */
export const Desktop: Story = {};

/** Same sheet at a phone width to preview how each slot re-crops on mobile. */
export const Mobile: Story = {
  parameters: {
    viewport: { defaultViewport: "mobile1" },
  },
};
