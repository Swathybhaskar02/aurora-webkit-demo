import type { Meta, StoryObj } from "@storybook/react";
import { TrichyGoldLandingPage } from "../components/TrichyGoldLandingPage";

const meta: Meta<typeof TrichyGoldLandingPage> = {
  title: "Templates/TrichyGoldLandingPage",
  component: TrichyGoldLandingPage,
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
