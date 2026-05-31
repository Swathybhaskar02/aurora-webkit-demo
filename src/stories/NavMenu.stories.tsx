import type { Meta, StoryObj } from "@storybook/react";
import React, { useState } from "react";
import { NavMenu, NavMenuConfig } from "../components/NavMenu";
import { ThemeProvider } from "../components/ThemeProvider";
import "../styles/base.css";
import "../styles/themes/warm.css";
import "../styles/themes/onyx.css";

const meta: Meta<typeof NavMenu> = {
  title: "Navigation/NavMenu",
  component: NavMenu,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  decorators: [
    (Story, context) => (
      <ThemeProvider
        theme={context.globals.theme || "warm"}
        suite={context.globals.suite || "ecom"}
      >
        <div style={{ padding: "2rem", minHeight: "600px", backgroundColor: "var(--background)" }}>
          {/* Mock nav wrapper to provide relative positioning context */}
          <div
            style={{
              position: "relative",
              width: "100%",
              height: "80px",
              backgroundColor: "var(--surface)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Story />
          </div>
        </div>
      </ThemeProvider>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof NavMenu>;

// Mock Icons
const IconWrapper = ({ children }: { children: React.ReactNode }) => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {children}
  </svg>
);
const RingIcon = () => (
  <IconWrapper>
    <circle cx="12" cy="12" r="8"></circle>
    <path d="M12 2v4"></path>
    <path d="M12 18v4"></path>
  </IconWrapper>
);
const PendantIcon = () => (
  <IconWrapper>
    <path d="M12 2v20"></path>
    <circle cx="12" cy="18" r="4"></circle>
  </IconWrapper>
);

const complexConfig: NavMenuConfig = {
  tabGroups: [
    {
      label: "Style",
      cards: [
        {
          title: "Temple Jewellery",
          subtitle: "Divine traditional craftsmanship",
          image:
            "https://images.unsplash.com/photo-1599643478524-41bec2967675?w=100&h=100&fit=crop",
          link: "#temple",
        },
        {
          title: "Turkish Jewellery",
          subtitle: "Intricate modern fusion",
          image:
            "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?w=100&h=100&fit=crop",
          link: "#turkish",
        },
        {
          title: "Bridal Jewellery",
          subtitle: "Complete authentic wedding sets",
          image:
            "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=100&h=100&fit=crop",
          link: "#bridal",
        },
      ],
    },
    {
      label: "Category",
      cards: [
        { title: "Bangles", subtitle: "22KT Gold Bangles", link: "#bangles" },
        { title: "Necklaces", subtitle: "22KT Gold Necklaces", link: "#necklaces" },
      ],
    },
  ],
  gridItems: [
    { title: "Kerala Designs", icon: <RingIcon />, link: "#kerala" },
    { title: "Antique Jewellery", icon: <PendantIcon />, link: "#antique" },
    { title: "Rajkot Designs", icon: <RingIcon />, link: "#rajkot" },
    { title: "Calcutta Designs", icon: <PendantIcon />, link: "#calcutta" },
  ],
  cta: {
    title: "Book a Virtual Bridal Appointment",
    buttonText: "Book Now",
    link: "#book",
  },
};

export const TrichyGold22KTExample: Story = {
  render: args => (
    <>
      <span style={{ cursor: "pointer", padding: "1rem", fontWeight: "bold" }}>
        Hover Me (Static Open State)
      </span>
      <NavMenu {...args} />
    </>
  ),
  args: {
    isOpen: true,
    config: complexConfig,
  },
};

export const InteractiveHover: Story = {
  render: args => {
    const [isOpen, setIsOpen] = useState(false);
    return (
      <div onMouseEnter={() => setIsOpen(true)} onMouseLeave={() => setIsOpen(false)}>
        <span style={{ cursor: "pointer", padding: "1rem", fontWeight: "bold" }}>
          Hover Me (Interactive)
        </span>
        <NavMenu {...args} isOpen={isOpen} />
      </div>
    );
  },
  args: {
    isOpen: false,
    config: complexConfig,
  },
};
