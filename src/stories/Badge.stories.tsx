import type { Meta, StoryObj } from "@storybook/react";
import { ShoppingCart } from "lucide-react";
import { Badge } from "../components/Badge";
import { Button } from "../components/Button";

const meta = {
  title: "Atoms/Badge",
  component: Badge,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "radio",
      options: ["pill", "counter"],
    },
    count: { control: "number" },
  },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Pill: Story = {
  args: {
    variant: "pill",
    children: "Bestseller",
  },
};

export const Counter: Story = {
  args: {
    variant: "counter",
    count: 3,
  },
};

export const Over99Counter: Story = {
  args: {
    variant: "counter",
    count: 150,
  },
};

export const OnIcon: Story = {
  render: () => (
    <Button
      variant="icon"
      shape="pill"
      icon={<ShoppingCart size={20} />}
      badgeCount={5}
      aria-label="Shopping Cart"
    />
  ),
};
