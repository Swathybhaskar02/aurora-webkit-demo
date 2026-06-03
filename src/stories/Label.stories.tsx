import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { Label } from "../components/Label";
import { ThemeProvider as WebkitThemeProvider } from "../components/ThemeProvider";

const meta: Meta<typeof Label> = {
  title: "components/primitives/Label",
  component: Label,
  parameters: {
    layout: "centered",
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "accent", "muted", "price", "success", "warning"],
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Label>;

export const Default: Story = {
  args: {
    children: "Label Text",
    variant: "default",
    size: "md",
  },
};

export const PriceLabel: Story = {
  args: {
    prefix: "Starting from",
    children: "$500",
    variant: "price",
    size: "md",
  },
};

export const AllVariants: Story = {
  render: () => (
    <WebkitThemeProvider suite="ecom" theme="warm">
      <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem", padding: "2rem" }}>
        <div>
          <h3 style={{ marginBottom: "0.5rem", fontSize: "0.875rem", color: "#666" }}>Default</h3>
          <Label variant="default">Default Label</Label>
        </div>
        <div>
          <h3 style={{ marginBottom: "0.5rem", fontSize: "0.875rem", color: "#666" }}>Accent</h3>
          <Label variant="accent">Accent Label</Label>
        </div>
        <div>
          <h3 style={{ marginBottom: "0.5rem", fontSize: "0.875rem", color: "#666" }}>Muted</h3>
          <Label variant="muted">Muted Label</Label>
        </div>
        <div>
          <h3 style={{ marginBottom: "0.5rem", fontSize: "0.875rem", color: "#666" }}>
            Price (with prefix)
          </h3>
          <Label variant="price" prefix="Starting from">
            $500
          </Label>
        </div>
        <div>
          <h3 style={{ marginBottom: "0.5rem", fontSize: "0.875rem", color: "#666" }}>Success</h3>
          <Label variant="success">In Stock</Label>
        </div>
        <div>
          <h3 style={{ marginBottom: "0.5rem", fontSize: "0.875rem", color: "#666" }}>Warning</h3>
          <Label variant="warning">Limited Stock</Label>
        </div>
      </div>
    </WebkitThemeProvider>
  ),
};

export const AllSizes: Story = {
  render: () => (
    <WebkitThemeProvider suite="ecom" theme="warm">
      <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem", padding: "2rem" }}>
        <div>
          <h3 style={{ marginBottom: "0.5rem", fontSize: "0.875rem", color: "#666" }}>Small</h3>
          <Label variant="price" size="sm" prefix="Starting from">
            $250
          </Label>
        </div>
        <div>
          <h3 style={{ marginBottom: "0.5rem", fontSize: "0.875rem", color: "#666" }}>
            Medium (default)
          </h3>
          <Label variant="price" size="md" prefix="Starting from">
            $500
          </Label>
        </div>
        <div>
          <h3 style={{ marginBottom: "0.5rem", fontSize: "0.875rem", color: "#666" }}>Large</h3>
          <Label variant="price" size="lg" prefix="Starting from">
            $1,200
          </Label>
        </div>
      </div>
    </WebkitThemeProvider>
  ),
};

export const PriceLabelsShowcase: Story = {
  render: () => (
    <WebkitThemeProvider suite="ecom" theme="warm">
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: "1.5rem",
          padding: "2rem",
          maxWidth: "500px",
        }}
      >
        <div
          style={{
            padding: "1rem",
            background: "var(--surface)",
            borderRadius: "0.75rem",
            border: "1px solid var(--border)",
          }}
        >
          <h4 style={{ margin: "0 0 0.5rem", fontSize: "1rem" }}>Wedding Gifts</h4>
          <Label variant="price" size="sm" prefix="Starting from">
            $500
          </Label>
        </div>
        <div
          style={{
            padding: "1rem",
            background: "var(--surface)",
            borderRadius: "0.75rem",
            border: "1px solid var(--border)",
          }}
        >
          <h4 style={{ margin: "0 0 0.5rem", fontSize: "1rem" }}>Anniversary Gifts</h4>
          <Label variant="price" size="sm" prefix="Starting from">
            $350
          </Label>
        </div>
        <div
          style={{
            padding: "1rem",
            background: "var(--surface)",
            borderRadius: "0.75rem",
            border: "1px solid var(--border)",
          }}
        >
          <h4 style={{ margin: "0 0 0.5rem", fontSize: "1rem" }}>Baby & Birth</h4>
          <Label variant="price" size="sm" prefix="Starting from">
            $150
          </Label>
        </div>
        <div
          style={{
            padding: "1rem",
            background: "var(--surface)",
            borderRadius: "0.75rem",
            border: "1px solid var(--border)",
          }}
        >
          <h4 style={{ margin: "0 0 0.5rem", fontSize: "1rem" }}>Corporate Gifts</h4>
          <Label variant="price" size="sm" prefix="Starting from">
            $100/piece
          </Label>
        </div>
      </div>
    </WebkitThemeProvider>
  ),
};

export const ThemeComparison: Story = {
  render: () => (
    <div style={{ display: "flex", gap: "2rem" }}>
      <WebkitThemeProvider suite="ecom" theme="warm">
        <div style={{ padding: "2rem", background: "var(--background)", borderRadius: "1rem" }}>
          <h3 style={{ marginBottom: "1rem" }}>Warm Theme</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            <Label variant="price" prefix="Starting from">
              $500
            </Label>
            <Label variant="accent">New Arrival</Label>
            <Label variant="success">In Stock</Label>
          </div>
        </div>
      </WebkitThemeProvider>
      <WebkitThemeProvider suite="ecom" theme="onyx">
        <div style={{ padding: "2rem", background: "var(--background)", borderRadius: "1rem" }}>
          <h3 style={{ marginBottom: "1rem", color: "var(--foreground)" }}>Onyx Theme</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            <Label variant="price" prefix="Starting from">
              $500
            </Label>
            <Label variant="accent">New Arrival</Label>
            <Label variant="success">In Stock</Label>
          </div>
        </div>
      </WebkitThemeProvider>
    </div>
  ),
};
