import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Pagination } from "../components/Pagination";

const meta = {
  title: "Molecules/Pagination",
  component: Pagination,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof Pagination>;

export default meta;
type Story = StoryObj<typeof meta>;

// Wrapper to provide state to the stateless component in Storybook
const PaginationWithState = (args: Parameters<typeof Pagination>[0]) => {
  const [page, setPage] = useState(args.currentPage || 1);
  return <Pagination {...args} currentPage={page} onPageChange={setPage} />;
};

export const Default: Story = {
  args: {
    currentPage: 1,
    totalPages: 5,
    onPageChange: () => {},
  },
  render: args => <PaginationWithState {...args} />,
};

export const ManyPages: Story = {
  args: {
    currentPage: 5,
    totalPages: 20,
    onPageChange: () => {},
  },
  render: args => <PaginationWithState {...args} />,
};

export const FirstPageDisabled: Story = {
  args: {
    currentPage: 1,
    totalPages: 10,
    onPageChange: () => {},
  },
  render: args => <PaginationWithState {...args} />,
};

export const LastPageDisabled: Story = {
  args: {
    currentPage: 10,
    totalPages: 10,
    onPageChange: () => {},
  },
  render: args => <PaginationWithState {...args} />,
};
