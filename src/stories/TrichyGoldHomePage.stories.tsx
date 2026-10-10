import type { Meta, StoryObj } from "@storybook/react";
import { TrichyGoldHomePage } from "../components/TrichyGoldHomePage";

const meta: Meta<typeof TrichyGoldHomePage> = {
  title: "Templates/TrichyGoldHomePage",
  component: TrichyGoldHomePage,
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Desktop: Story = {
  args: { imageSet: "generated" },
};

export const Mobile: Story = {
  args: { imageSet: "generated" },
  parameters: {
    viewport: { defaultViewport: "mobile1" },
  },
};

export const PlaceholderDesktop: Story = {
  args: { imageSet: "placeholder" },
};

export const PlaceholderMobile: Story = {
  args: { imageSet: "placeholder" },
  parameters: {
    viewport: { defaultViewport: "mobile1" },
  },
};
