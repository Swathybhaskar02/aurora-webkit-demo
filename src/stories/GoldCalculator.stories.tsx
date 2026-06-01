import type { Meta, StoryObj } from "@storybook/react";
import { GoldCalculator } from "../components/GoldCalculator";

const meta: Meta<typeof GoldCalculator> = {
  title: "Components/GoldCalculator",
  component: GoldCalculator,
  parameters: {
    layout: "centered",
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
