import type { Meta, StoryObj } from "@storybook/react";
import React from "react";

const descFontOptions = [
  {
    name: "Outfit",
    family: "'Outfit', sans-serif",
    description: "Current - Modern geometric sans",
  },
  {
    name: "Raleway",
    family: "'Raleway', sans-serif",
    description: "Elegant thin sans - luxury feel",
  },
  {
    name: "Montserrat",
    family: "'Montserrat', sans-serif",
    description: "Clean geometric - very popular",
  },
  {
    name: "Poppins",
    family: "'Poppins', sans-serif",
    description: "Friendly geometric - modern apps",
  },
  {
    name: "DM Sans",
    family: "'DM Sans', sans-serif",
    description: "Low contrast - contemporary",
  },
  {
    name: "Inter",
    family: "'Inter', sans-serif",
    description: "UI optimized - crisp and clean",
  },
  {
    name: "Jost",
    family: "'Jost', sans-serif",
    description: "Bauhaus inspired - geometric elegance",
  },
  {
    name: "Quicksand",
    family: "'Quicksand', sans-serif",
    description: "Rounded friendly - soft modern",
  },
  {
    name: "Nunito Sans",
    family: "'Nunito Sans', sans-serif",
    description: "Balanced sans - great readability",
  },
  {
    name: "Source Sans 3",
    family: "'Source Sans 3', sans-serif",
    description: "Adobe's workhorse - professional",
  },
  {
    name: "Lato",
    family: "'Lato', sans-serif",
    description: "Warm humanist - friendly professional",
  },
  {
    name: "Work Sans",
    family: "'Work Sans', sans-serif",
    description: "Optimized for screens - clean",
  },
];

const googleFontsUrl =
  "https://fonts.googleapis.com/css2?family=Cormorant:wght@400;500;600&family=DM+Sans:wght@300;400;500&family=Inter:wght@300;400;500&family=Jost:wght@300;400;500&family=Lato:wght@300;400;700&family=Montserrat:wght@300;400;500&family=Nunito+Sans:wght@300;400;500&family=Outfit:wght@300;400;500&family=Poppins:wght@300;400;500&family=Quicksand:wght@300;400;500&family=Raleway:wght@300;400;500&family=Source+Sans+3:wght@300;400;500&family=Work+Sans:wght@300;400;500&display=swap";

const PairingPreview = () => {
  return (
    <>
      <link href={googleFontsUrl} rel="stylesheet" />
      <div
        style={{
          padding: "2rem",
          backgroundColor: "var(--background)",
          color: "var(--foreground)",
          minHeight: "100vh",
        }}
      >
        <div style={{ marginBottom: "2rem", textAlign: "center" }}>
          <h1 style={{ fontSize: "1.5rem", fontWeight: 300, marginBottom: "0.5rem" }}>
            Cormorant + Description Font Pairings
          </h1>
          <p style={{ opacity: 0.6, fontSize: "0.9rem" }}>
            Title: Cormorant | Description: Various modern sans-serif options
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
            gap: "1.5rem",
            maxWidth: "1400px",
            margin: "0 auto",
          }}
        >
          {descFontOptions.map((font) => (
            <div
              key={font.name}
              style={{
                borderRadius: "1rem",
                overflow: "hidden",
                background: "linear-gradient(135deg, rgba(0,0,0,0.88) 0%, rgba(25,22,18,0.95) 100%)",
                color: "#fff",
              }}
            >
              {/* Banner simulation */}
              <div style={{ padding: "2.5rem 2rem 2rem" }}>
                <h3
                  style={{
                    fontFamily: "'Cormorant', Georgia, serif",
                    fontSize: "2.25rem",
                    fontWeight: 500,
                    marginBottom: "1rem",
                    lineHeight: 1.15,
                  }}
                >
                  Bridal Perfection
                </h3>
                <p
                  style={{
                    fontFamily: font.family,
                    fontSize: "1.05rem",
                    opacity: 0.9,
                    marginBottom: "1.5rem",
                    fontWeight: 400,
                    lineHeight: 1.5,
                  }}
                >
                  The ultimate collection for your big day. Handcrafted with love.
                </p>
                <button
                  style={{
                    fontFamily: font.family,
                    fontSize: "0.8rem",
                    fontWeight: 500,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    background: "transparent",
                    border: "1px solid rgba(255,255,255,0.4)",
                    color: "#fff",
                    padding: "0.75rem 1.5rem",
                    cursor: "pointer",
                  }}
                >
                  Shop Bridal
                </button>
              </div>

              {/* Font name label */}
              <div
                style={{
                  padding: "1rem 2rem",
                  background: "rgba(255,255,255,0.05)",
                  borderTop: "1px solid rgba(255,255,255,0.1)",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: "0.85rem",
                      fontWeight: 600,
                      fontFamily: "'Outfit', sans-serif",
                    }}
                  >
                    {font.name}
                  </div>
                  <div
                    style={{
                      fontSize: "0.7rem",
                      opacity: 0.5,
                      fontFamily: "'Outfit', sans-serif",
                    }}
                  >
                    {font.description}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

const LightPairingPreview = () => {
  return (
    <>
      <link href={googleFontsUrl} rel="stylesheet" />
      <div
        style={{
          padding: "2rem",
          backgroundColor: "#F7F3E8",
          color: "#3D3225",
          minHeight: "100vh",
        }}
      >
        <div style={{ marginBottom: "2rem", textAlign: "center" }}>
          <h1 style={{ fontSize: "1.5rem", fontWeight: 300, marginBottom: "0.5rem" }}>
            Light Background Pairings
          </h1>
          <p style={{ opacity: 0.6, fontSize: "0.9rem" }}>
            See how the fonts look on the warm theme
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
            gap: "1.5rem",
            maxWidth: "1400px",
            margin: "0 auto",
          }}
        >
          {descFontOptions.map((font) => (
            <div
              key={font.name}
              style={{
                borderRadius: "1rem",
                overflow: "hidden",
                background: "#fff",
                border: "1px solid rgba(0,0,0,0.08)",
                boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
              }}
            >
              <div style={{ padding: "2.5rem 2rem 2rem" }}>
                <h3
                  style={{
                    fontFamily: "'Cormorant', Georgia, serif",
                    fontSize: "2.25rem",
                    fontWeight: 500,
                    marginBottom: "1rem",
                    lineHeight: 1.15,
                    color: "#3D3225",
                  }}
                >
                  Heritage Gold
                </h3>
                <p
                  style={{
                    fontFamily: font.family,
                    fontSize: "1.05rem",
                    opacity: 0.75,
                    marginBottom: "1.5rem",
                    fontWeight: 400,
                    lineHeight: 1.5,
                    color: "#3D3225",
                  }}
                >
                  Timeless designs crafted with precision. Discover our curated collection.
                </p>
                <button
                  style={{
                    fontFamily: font.family,
                    fontSize: "0.8rem",
                    fontWeight: 500,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    background: "#3D3225",
                    border: "none",
                    color: "#fff",
                    padding: "0.75rem 1.5rem",
                    cursor: "pointer",
                  }}
                >
                  Explore Collection
                </button>
              </div>

              <div
                style={{
                  padding: "1rem 2rem",
                  background: "rgba(0,0,0,0.02)",
                  borderTop: "1px solid rgba(0,0,0,0.06)",
                }}
              >
                <div style={{ fontSize: "0.85rem", fontWeight: 600 }}>{font.name}</div>
                <div style={{ fontSize: "0.7rem", opacity: 0.5 }}>{font.description}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

const meta: Meta = {
  title: "Foundation/Typography Pairings",
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;
type Story = StoryObj;

export const DarkBanners: Story = {
  render: () => <PairingPreview />,
};

export const LightBanners: Story = {
  render: () => <LightPairingPreview />,
};
