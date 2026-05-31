import type { Meta, StoryObj } from "@storybook/react";
import { Skeleton } from "../components/Skeleton";

const meta = {
  title: "Atoms/Skeleton",
  component: Skeleton,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    width: { control: "text" },
    height: { control: "text" },
    variant: {
      control: "radio",
      options: ["rect", "circle"],
    },
  },
} satisfies Meta<typeof Skeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    width: "300px",
    height: "200px",
  },
};

export const Circle: Story = {
  args: {
    width: "64px",
    height: "64px",
    variant: "circle",
  },
};

export const CompositeCard: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
        width: "300px",
        padding: "1rem",
        border: "1px solid var(--border)",
        borderRadius: "1rem",
      }}
    >
      <Skeleton height="200px" style={{ borderRadius: "0.5rem" }} />
      <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
        <Skeleton variant="circle" width="48px" height="48px" />
        <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", flex: 1 }}>
          <Skeleton height="16px" width="80%" />
          <Skeleton height="14px" width="40%" />
        </div>
      </div>
    </div>
  ),
};
