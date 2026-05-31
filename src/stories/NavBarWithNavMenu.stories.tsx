import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { NavBar } from "../components/NavBar";
import { ThemeProvider } from "../components/ThemeProvider";
import "../styles/base.css";
import "../styles/themes/warm.css";

const meta: Meta<typeof NavBar> = {
  title: "Navigation/NavBarWithNavMenu",
  component: NavBar,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
  decorators: [
    (Story, context) => (
      <ThemeProvider
        theme={context.globals.theme || "warm"}
        suite={context.globals.suite || "ecom"}
      >
        <div style={{ minHeight: "200vh", backgroundColor: "var(--background)" }}>
          <Story />
          <div
            style={{
              padding: "4rem 2rem",
              maxWidth: "1200px",
              margin: "0 auto",
              color: "var(--foreground)",
            }}
          >
            <h1 style={{ fontSize: "3rem", marginBottom: "2rem" }}>Scroll down to see the magic</h1>
            <p
              style={{
                fontSize: "1.2rem",
                lineHeight: "1.8",
                color: "var(--foreground-muted)",
                marginBottom: "4rem",
              }}
            >
              As you scroll down the page, the navigation bar gracefully transitions into a frosted,
              sticky state. The background becomes partially transparent with a heavy backdrop blur,
              the padding decreases to save space, and the logo subtly shrinks to maintain focus on
              the luxury products below.
            </p>
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                style={{
                  height: "300px",
                  backgroundColor: "color-mix(in srgb, var(--surface) 50%, transparent)",
                  borderRadius: "1rem",
                  marginBottom: "2rem",
                  border: "1px solid var(--border)",
                }}
              />
            ))}
          </div>
        </div>
      </ThemeProvider>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof NavBar>;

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
const DiamondIcon = () => (
  <IconWrapper>
    <polygon points="12 2 2 7 12 22 22 7 12 2"></polygon>
    <polyline points="2 7 12 7 22 7"></polyline>
    <polyline points="12 22 12 7"></polyline>
  </IconWrapper>
);
const GiftIcon = () => (
  <IconWrapper>
    <rect x="3" y="8" width="18" height="14" rx="2" ry="2"></rect>
    <line x1="12" y1="8" x2="12" y2="22"></line>
    <path d="M19 8c-1.77 0-3.23-1.46-3.23-3.23S17.23 1.54 19 1.54 22.23 3 22.23 4.77 20.77 8 19 8z"></path>
    <path d="M5 8C3.23 8 1.77 6.54 1.77 4.77S3.23 1.54 5 1.54 8.23 3 8.23 4.77 6.77 8 5 8z"></path>
  </IconWrapper>
);

export const FullIntegration: Story = {
  args: {
    items: [
      {
        label: "GOLD",
        href: "#",
        navMenu: {
          tabGroups: [
            {
              label: "Style",
              cards: [
                {
                  title: "Temple Jewellery",
                  subtitle: "Divine traditional craftsmanship",
                  link: "#",
                },
                { title: "Turkish Jewellery", subtitle: "Intricate modern fusion", link: "#" },
                { title: "Bridal Jewellery", subtitle: "Complete wedding sets", link: "#" },
              ],
            },
            {
              label: "Category",
              cards: [
                { title: "Bangles", subtitle: "Solid 22KT Gold", link: "#" },
                { title: "Necklaces", subtitle: "Bridal and Daily Wear", link: "#" },
              ],
            },
          ],
          gridItems: [
            { title: "Kerala Designs", icon: <RingIcon />, link: "#" },
            { title: "Antique Jewellery", icon: <RingIcon />, link: "#" },
            { title: "Rajkot Designs", icon: <RingIcon />, link: "#" },
            { title: "Calcutta Designs", icon: <RingIcon />, link: "#" },
          ],
          cta: {
            title: "Book a Virtual Bridal Appointment",
            buttonText: "Book Now",
            link: "#",
          },
        },
      },
      {
        label: "ITALIAN",
        href: "#",
        navMenu: {
          cards: [
            { title: "Minimal Chains", subtitle: "Everyday Italian elegance", link: "#" },
            { title: "Office Wear", subtitle: "Professional luxury", link: "#" },
            { title: "Contemporary Rings", subtitle: "Modern statement pieces", link: "#" },
          ],
          gridItems: [
            { title: "Lightweight Necklaces", icon: <RingIcon />, link: "#" },
            { title: "Modern Earrings", icon: <RingIcon />, link: "#" },
            { title: "Daily Luxury Collections", icon: <RingIcon />, link: "#" },
          ],
          cta: {
            title: "Explore the Italian Collection",
            buttonText: "Shop 18KT",
            link: "#",
          },
        },
      },
      {
        label: "DIAMONDS",
        href: "#",
        navMenu: {
          tabGroups: [
            {
              label: "22KT Uncut Diamonds",
              cards: [
                { title: "Bridal Sets", subtitle: "Royal heritage styling", link: "#" },
                { title: "Statement Necklaces", subtitle: "Traditional uncut majesty", link: "#" },
              ],
            },
            {
              label: "18KT White Diamonds",
              cards: [
                { title: "Solitaires", subtitle: "Timeless brilliance", link: "#" },
                { title: "Tennis Bracelets", subtitle: "Classic elegance", link: "#" },
              ],
            },
          ],
          gridItems: [
            { title: "Heritage Earrings", icon: <DiamondIcon />, link: "#" },
            { title: "Uncut Bangles", icon: <DiamondIcon />, link: "#" },
          ],
          cta: {
            title: "Learn about our Diamond Grading",
            buttonText: "Read Guide",
            link: "#",
          },
        },
      },
      {
        label: "THALIS",
        href: "#",
        navMenu: {
          cards: [
            { title: "Tamil Thali", subtitle: "Traditional authentic designs", link: "#" },
            { title: "Kerala Thali", subtitle: "Classic regional patterns", link: "#" },
            { title: "Telugu Thali", subtitle: "Heritage craftsmanship", link: "#" },
          ],
          gridItems: [
            { title: "Thali Chains", icon: <RingIcon />, link: "#" },
            { title: "Custom Traditional Designs", icon: <RingIcon />, link: "#" },
          ],
          cta: {
            title: "Speak to a Thali Specialist",
            buttonText: "Contact Us",
            link: "#",
          },
        },
      },
      {
        label: "GIFTS",
        href: "#",
        navMenu: {
          tabGroups: [
            {
              label: "Custom Jewellery",
              cards: [
                { title: "Custom Name Pendants", subtitle: "Available in 5+ languages", link: "#" },
                {
                  title: "Bespoke Bridal Sets",
                  subtitle: "Designed exclusively for you",
                  link: "#",
                },
              ],
            },
            {
              label: "Gifting",
              cards: [
                { title: "For Her", subtitle: "Romantic gifts", link: "#" },
                { title: "For Kids", subtitle: "Baby bracelets", link: "#" },
              ],
            },
          ],
          gridItems: [
            { title: "Wedding Gifts", icon: <GiftIcon />, link: "#" },
            { title: "Baby & Birth Gifts", icon: <GiftIcon />, link: "#" },
            { title: "Corporate Gifts", icon: <GiftIcon />, link: "#" },
            { title: "Anniversary Gifts", icon: <GiftIcon />, link: "#" },
          ],
          cta: {
            title: "Submit a Custom Design Request",
            buttonText: "Upload Design",
            link: "#",
          },
        },
      },
    ],
  },
};
