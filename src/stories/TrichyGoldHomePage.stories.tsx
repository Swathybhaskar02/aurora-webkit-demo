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

export const Desktop: Story = {};

export const Mobile: Story = {
  parameters: {
    viewport: { defaultViewport: "mobile1" },
  },
};
