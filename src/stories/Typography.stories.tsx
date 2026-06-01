import type { Meta, StoryObj } from "@storybook/react";
import React from "react";

const fontOptions = [
  {
    name: "Josefin Sans",
    family: "'Josefin Sans', sans-serif",
    description: "Ultra-thin geometric - Elegant Scandinavian minimal",
    weights: [100, 200, 300, 400],
  },
  {
    name: "Poiret One",
    family: "'Poiret One', cursive",
    description: "Art Deco thin - 1920s glamour, very delicate",
    weights: [400],
  },
  {
    name: "Didact Gothic",
    family: "'Didact Gothic', sans-serif",
    description: "Clean thin humanist - Understated elegance",
    weights: [400],
  },
  {
    name: "Italiana",
    family: "'Italiana', serif",
    description: "Thin Italian serif - Sophisticated minimal",
    weights: [400],
  },
  {
    name: "Tenor Sans",
    family: "'Tenor Sans', sans-serif",
    description: "Elegant thin humanist - Classic luxury",
    weights: [400],
  },
  {
    name: "Raleway",
    family: "'Raleway', sans-serif",
    description: "Thin elegant sans - Very popular for luxury",
    weights: [100, 200, 300, 400],
  },
  {
    name: "Montserrat",
    family: "'Montserrat', sans-serif",
    description: "Thin geometric - Modern luxury brands",
    weights: [100, 200, 300, 400],
  },
  {
    name: "Cormorant",
    family: "'Cormorant', serif",
    description: "Light elegant serif - Refined Garamond style",
    weights: [300, 400, 500],
  },
  {
    name: "Cinzel",
    family: "'Cinzel', serif",
    description: "Thin Roman capitals - Premium jewelry classic",
    weights: [400, 500],
  },
  {
    name: "Marcellus",
    family: "'Marcellus', serif",
    description: "Elegant Roman - Timeless luxury feel",
    weights: [400],
  },
  {
    name: "Julius Sans One",
    family: "'Julius Sans One', sans-serif",
    description: "Ultra-thin display - High fashion minimal",
    weights: [400],
  },
  {
    name: "Jost",
    family: "'Jost', sans-serif",
    description: "Bauhaus thin - Geometric elegance",
    weights: [100, 200, 300, 400],
  },
];

const googleFontsUrl =
  "https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500&family=Cormorant:ital,wght@0,300;0,400;0,500;1,300;1,400;1,500&family=Didact+Gothic&family=Italiana&family=Josefin+Sans:wght@100;200;300;400&family=Jost:wght@100;200;300;400&family=Julius+Sans+One&family=Marcellus&family=Montserrat:wght@100;200;300;400&family=Poiret+One&family=Raleway:wght@100;200;300;400&family=Tenor+Sans&display=swap";

const TypographyPreview = () => {
  return (
    <>
      <link href={googleFontsUrl} rel="stylesheet" />
      <div
        style={{
          padding: "2rem",
          maxWidth: "1200px",
          margin: "0 auto",
          backgroundColor: "var(--background)",
          color: "var(--foreground)",
        }}
      >
        <div style={{ marginBottom: "3rem", textAlign: "center" }}>
          <h1 style={{ fontSize: "2rem", fontWeight: 300, marginBottom: "0.5rem" }}>
            Typography Preview
          </h1>
          <p style={{ opacity: 0.7, fontSize: "0.95rem" }}>
            Compare font options for luxury jewelry e-commerce
          </p>
        </div>

        {/* Banner Preview Section */}
        <section style={{ marginBottom: "4rem" }}>
          <h2
            style={{
              fontSize: "0.75rem",
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              marginBottom: "1.5rem",
              opacity: 0.6,
            }}
          >
            Banner Title Preview (Italic)
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: "1.5rem",
            }}
          >
            {fontOptions
              .filter((f) => !f.name.includes("Tenor"))
              .map((font) => (
                <div
                  key={font.name}
                  style={{
                    padding: "2rem",
                    borderRadius: "1rem",
                    background: "linear-gradient(135deg, rgba(0,0,0,0.85) 0%, rgba(30,25,20,0.9) 100%)",
                    color: "#fff",
                  }}
                >
                  {/* Regular Style */}
                  <h3
                    style={{
                      fontFamily: font.family,
                      fontSize: "2rem",
                      fontWeight: 400,
                      fontStyle: "normal",
                      marginBottom: "0.5rem",
                      lineHeight: 1.2,
                    }}
                  >
                    Bridal Perfection
                  </h3>
                  <p
                    style={{
                      fontFamily: font.family,
                      fontSize: "1rem",
                      fontStyle: "normal",
                      opacity: 0.85,
                      marginBottom: "1.25rem",
                      fontWeight: 400,
                    }}
                  >
                    The ultimate collection for your big day.
                  </p>
                  
                  {/* Italic Style */}
                  <div style={{ 
                    borderTop: "1px solid rgba(255,255,255,0.15)", 
                    paddingTop: "1rem",
                    marginTop: "0.5rem" 
                  }}>
                    <span style={{ 
                      fontSize: "0.6rem", 
                      opacity: 0.4, 
                      textTransform: "uppercase",
                      letterSpacing: "0.1em",
                      fontFamily: "'Outfit', sans-serif",
                      display: "block",
                      marginBottom: "0.5rem"
                    }}>
                      Italic version
                    </span>
                    <h4
                      style={{
                        fontFamily: font.family,
                        fontSize: "1.5rem",
                        fontWeight: 400,
                        fontStyle: "italic",
                        marginBottom: "0.25rem",
                        lineHeight: 1.2,
                      }}
                    >
                      Bridal Perfection
                    </h4>
                  </div>
                  
                  <div
                    style={{
                      fontSize: "0.7rem",
                      textTransform: "uppercase",
                      letterSpacing: "0.05em",
                      opacity: 0.5,
                      fontFamily: "'Outfit', sans-serif",
                      marginTop: "1rem",
                      paddingTop: "0.75rem",
                      borderTop: "1px solid rgba(255,255,255,0.1)",
                    }}
                  >
                    {font.name}
                  </div>
                </div>
              ))}
          </div>
        </section>

        {/* Full Specimen Section */}
        <section>
          <h2
            style={{
              fontSize: "0.75rem",
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              marginBottom: "1.5rem",
              opacity: 0.6,
            }}
          >
            Full Font Specimens
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
            {fontOptions.map((font) => (
              <div
                key={font.name}
                style={{
                  padding: "2rem",
                  border: "1px solid var(--border, #e5e5e5)",
                  borderRadius: "0.75rem",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    marginBottom: "1.5rem",
                    flexWrap: "wrap",
                    gap: "1rem",
                  }}
                >
                  <div>
                    <h3 style={{ fontSize: "1.1rem", fontWeight: 600, marginBottom: "0.25rem" }}>
                      {font.name}
                    </h3>
                    <p style={{ fontSize: "0.8rem", opacity: 0.6 }}>{font.description}</p>
                  </div>
                  <code
                    style={{
                      fontSize: "0.7rem",
                      padding: "0.25rem 0.5rem",
                      background: "var(--surface, #f5f5f5)",
                      borderRadius: "4px",
                      opacity: 0.7,
                    }}
                  >
                    {font.family.split(",")[0]}
                  </code>
                </div>

                {/* Display Sizes */}
                <div style={{ fontFamily: font.family }}>
                  <p style={{ fontSize: "2.5rem", fontWeight: 400, lineHeight: 1.2, marginBottom: "0.5rem" }}>
                    Heritage Gold Collection
                  </p>
                  <p
                    style={{
                      fontSize: "2rem",
                      fontWeight: 400,
                      fontStyle: "italic",
                      lineHeight: 1.2,
                      marginBottom: "0.5rem",
                    }}
                  >
                    Heritage Gold Collection
                  </p>
                  <p style={{ fontSize: "1.25rem", fontWeight: 300, lineHeight: 1.4, marginBottom: "0.5rem" }}>
                    Timeless designs crafted with precision. Forever yours.
                  </p>
                  <p style={{ fontSize: "1rem", lineHeight: 1.6, opacity: 0.8 }}>
                    Our artisans blend traditional South Indian craftsmanship with contemporary elegance,
                    creating pieces that honor heritage while embracing modern sophistication.
                  </p>
                </div>

                {/* Weight Samples */}
                <div
                  style={{
                    marginTop: "1.5rem",
                    paddingTop: "1rem",
                    borderTop: "1px solid var(--border, #e5e5e5)",
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "1.5rem",
                  }}
                >
                  {font.weights.map((weight) => (
                    <div key={weight} style={{ fontFamily: font.family }}>
                      <span style={{ fontSize: "0.65rem", opacity: 0.5, display: "block" }}>
                        {weight}
                      </span>
                      <span style={{ fontSize: "1.25rem", fontWeight: weight }}>Aa Bb Cc</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
};

const meta: Meta = {
  title: "Foundation/Typography",
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;
type Story = StoryObj;

export const FontComparison: Story = {
  render: () => <TypographyPreview />,
};

export const BannerPreview: Story = {
  render: () => (
    <>
      <link href={googleFontsUrl} rel="stylesheet" />
      <div
        style={{
          minHeight: "100vh",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))",
          gap: "0",
        }}
      >
        {fontOptions
          .filter((f) => !f.name.includes("Tenor"))
          .map((font) => (
            <div
              key={font.name}
              style={{
                padding: "3rem",
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-end",
                minHeight: "50vh",
                background:
                  "linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.3) 50%, transparent 100%), url('https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800') center/cover",
                color: "#fff",
              }}
            >
              <h3
                style={{
                  fontFamily: font.family,
                  fontSize: "2.5rem",
                  fontWeight: 400,
                  fontStyle: "italic",
                  marginBottom: "0.75rem",
                  lineHeight: 1.1,
                  textShadow: "0 2px 10px rgba(0,0,0,0.3)",
                }}
              >
                Traditional Gold
              </h3>
              <p
                style={{
                  fontFamily: font.family,
                  fontSize: "1.1rem",
                  fontStyle: "italic",
                  opacity: 0.9,
                  marginBottom: "1.5rem",
                  fontWeight: 300,
                }}
              >
                Timeless designs. Forever yours.
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                <span
                  style={{
                    fontSize: "0.8rem",
                    textTransform: "uppercase",
                    letterSpacing: "0.15em",
                    fontFamily: "'Outfit', sans-serif",
                    fontWeight: 500,
                  }}
                >
                  Shop Now →
                </span>
                <span
                  style={{
                    fontSize: "0.65rem",
                    opacity: 0.5,
                    fontFamily: "'Outfit', sans-serif",
                    marginLeft: "auto",
                  }}
                >
                  {font.name}
                </span>
              </div>
            </div>
          ))}
      </div>
    </>
  ),
};
