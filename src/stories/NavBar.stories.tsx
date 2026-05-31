import type { Meta, StoryObj } from "@storybook/react";
import { NavBar } from "../components/NavBar";

const meta: Meta<typeof NavBar> = {
  title: "Components/NavBar",
  component: NavBar,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
  args: {
    items: [
      { label: "Home", href: "#" },
      { label: "Collections", href: "#" },
      { label: "About Us", href: "#" },
      { label: "Contact", href: "#" },
    ],
  },
};

export default meta;
type Story = StoryObj<typeof NavBar>;

export const Default: Story = {
  args: {},
};

export const WithoutItems: Story = {
  args: {
    items: [],
  },
};

export const WithScrollableContent: Story = {
  render: args => (
    <div style={{ height: "200vh", backgroundColor: "var(--background)" }}>
      <NavBar {...args} />
      <div
        style={{
          padding: "4rem 2rem",
          color: "var(--foreground)",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        <h1
          style={{
            fontSize: "2.5rem",
            marginBottom: "1rem",
            fontFamily: "var(--font-family-theme)",
          }}
        >
          Scroll down to see the magic
        </h1>
        <p
          style={{
            fontSize: "1.2rem",
            lineHeight: "1.6",
            color: "var(--foreground-secondary)",
            maxWidth: "800px",
          }}
        >
          As you scroll down the page, the navigation bar gracefully transitions into a frosty,
          sticky state. The background becomes partially transparent with a heavy backdrop blur, the
          padding decreases to save screen real estate, and the brand logo scales down seamlessly to
          complete the elegant, unobtrusive feel.
        </p>
        <div style={{ marginTop: "4rem", display: "flex", flexDirection: "column", gap: "2rem" }}>
          <div
            style={{
              height: "300px",
              borderRadius: "1rem",
              backgroundColor: "var(--surface)",
              border: "1px solid var(--border)",
            }}
          />
          <div
            style={{
              height: "300px",
              borderRadius: "1rem",
              backgroundColor: "var(--surface)",
              border: "1px solid var(--border)",
            }}
          />
          <div
            style={{
              height: "300px",
              borderRadius: "1rem",
              backgroundColor: "var(--surface)",
              border: "1px solid var(--border)",
            }}
          />
        </div>
      </div>
    </div>
  ),
};
