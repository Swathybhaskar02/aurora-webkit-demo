import type { Meta, StoryObj } from "@storybook/react";
import { LoadingSpinner } from "../components/LoadingSpinner";

const meta = {
  title: "Atoms/LoadingSpinner",
  component: LoadingSpinner,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    size: {
      control: "text",
      description: 'Size of the spinner (e.g., "1em", "24px", 32)',
    },
    className: {
      control: "text",
      description: "Additional CSS classes",
    },
  },
} satisfies Meta<typeof LoadingSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    size: "2em",
  },
};

export const InsideText: Story = {
  render: () => (
    <div
      style={{
        color: "var(--accent)",
        display: "flex",
        alignItems: "center",
        gap: "0.5rem",
        fontSize: "1.25rem",
      }}
    >
      <LoadingSpinner />
      <span>Processing...</span>
    </div>
  ),
};
