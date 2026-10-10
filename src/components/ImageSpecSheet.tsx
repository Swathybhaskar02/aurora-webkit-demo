import React from "react";

import "../styles/templates/trichy-gold-home-page.css";
import "../styles/templates/image-spec-sheet.css";

// ==========================================
// Single source of truth for every image container on the home page.
// Shared by this visual stencil sheet and docs/specs/trichy-gold-home-page.md.
// Sizes are recommended master exports (~2x for retina). Match the ratio —
// the layout scales fluidly, so ratio matters more than exact pixels.
// ==========================================

export interface ImageSpec {
  /** Human-readable container name */
  name: string;
  /** Aspect ratio + recommended export size on desktop */
  desktop: string;
  /** Aspect ratio + recommended export size on mobile */
  mobile: string;
  /** File format / art-direction note */
  format: string;
}

export const IMAGE_SPECS: Record<string, ImageSpec> = {
  hero: {
    name: "Hero Banner",
    desktop: "5:2 · 2560×1024",
    mobile: "4:5 · 1080×1350",
    format: "JPG · subject on right (desktop) / centre (mobile), keep text-safe zone",
  },
  category: {
    name: "Category Icon",
    desktop: "1:1 · 320×320",
    mobile: "1:1 · 240×240",
    format: "PNG (transparent) · single product, centred",
  },
  featurePortrait: {
    name: "Feature — Portrait",
    desktop: "9:8 · 1080×960",
    mobile: "1:1 · 1080×1080",
    format: "JPG · model / lifestyle",
  },
  featureWide: {
    name: "Feature — Bangles (wide)",
    desktop: "7:2 · 1680×480",
    mobile: "16:9 · 1080×608",
    format: "JPG · product, right-weighted",
  },
  featureSmall: {
    name: "Feature — Earrings / Rings",
    desktop: "5:3 · 800×480",
    mobile: "16:9 · 1080×608",
    format: "JPG · product",
  },
  collectionTall: {
    name: "Collection — Turkish (tall)",
    desktop: "5:4 · 1320×1040",
    mobile: "3:4 · 1080×1440",
    format: "JPG · model / editorial",
  },
  collectionWide: {
    name: "Collection — Heritage (wide)",
    desktop: "21:8 · 1320×504",
    mobile: "16:9 · 1080×608",
    format: "JPG · product spread",
  },
  collectionSmall: {
    name: "Collection — Kerala / Kolkata",
    desktop: "5:4 · 660×528",
    mobile: "16:9 · 1080×608",
    format: "JPG · product / model",
  },
  persona: {
    name: "Persona — Womens / Mens / Kids",
    desktop: "11:10 · 660×600",
    mobile: "16:9 · 1080×608",
    format: "JPG · lifestyle",
  },
  bespoke: {
    name: "Bespoke — Hero Banner",
    desktop: "5:1 · 2560×512",
    mobile: "16:9 · 1080×608",
    format: "JPG · full-width hero; subject on right, left text-safe zone",
  },
  weddingBanner: {
    name: "Wedding — Row Banner",
    desktop: "4:3 · 1340×1000",
    mobile: "3:2 · 1080×720",
    format: "JPG · bridal editorial, left text-safe zone",
  },
  weddingProduct: {
    name: "Wedding — Product Shot",
    desktop: "4:5 · 800×1000",
    mobile: "4:5 · 800×1000",
    format: "PNG / JPG · single product on clean background",
  },
  trio: {
    name: "Banner — Everyday / Statement / Light",
    desktop: "20:9 · 880×400",
    mobile: "2:1 · 1080×540",
    format: "JPG · model, left text-safe zone",
  },
  gift: {
    name: "Gift Tile",
    desktop: "8:5 · 660×400",
    mobile: "6:7 · 640×760",
    format: "JPG · gifting theme",
  },
  virtual: {
    name: "Virtual Shopping",
    desktop: "3:2 · 1280×854",
    mobile: "3:2 · 1080×720",
    format: "JPG · advisor on video call",
  },
  instagram: {
    name: "Instagram Reel Thumb",
    desktop: "1:1 · 400×400",
    mobile: "1:1 · 400×400",
    format: "JPG / MP4 poster",
  },
  trustIcon: {
    name: "Trust Signal Icon",
    desktop: "1:1 · 160×160",
    mobile: "1:1 · 120×120",
    format: "PNG / SVG transparent · single-colour line icon on gold (#C9A24B)",
  },
  invest: {
    name: "Invest App Mockup / Phone",
    desktop: "9:19.5 · 1080×2340",
    mobile: "9:19.5 · 1080×2340",
    format: "PNG (transparent) · phone-frame graphic supplied by design team",
  },
  investBg: {
    name: "Invest — Panel Background",
    desktop: "3:2 · 1280×854",
    mobile: "3:2 · 1080×720",
    format: "JPG · dark ambient gold texture; keep dark for overlaid text, left text-safe",
  },
};

const Stencil: React.FC<{
  specKey: keyof typeof IMAGE_SPECS;
  className?: string;
  style?: React.CSSProperties;
}> = ({ specKey, className, style }) => {
  const spec = IMAGE_SPECS[specKey];
  return (
    <div className={`tg-stencil${className ? ` ${className}` : ""}`} style={style}>
      <span className="tg-stencil-name">{spec.name}</span>
      <span className="tg-stencil-dim">
        Desktop <strong>{spec.desktop}</strong>
      </span>
      <span className="tg-stencil-dim">
        Mobile <strong>{spec.mobile}</strong>
      </span>
      <span className="tg-stencil-fmt">{spec.format}</span>
    </div>
  );
};

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <p className="tg-spec-section-title">{children}</p>
);

export const ImageSpecSheet: React.FC = () => {
  return (
    <div className="tg-spec">
      <header className="tg-spec-header">
        <h1 className="tg-spec-title">Trichy Gold — Home Page Image Spec Sheet</h1>
        <p className="tg-spec-note">
          Every image slot on the home page, shown to scale as a wireframe. Sizes are recommended
          master exports (~2× for retina). Please match the <strong>aspect ratio</strong> — the
          layout scales fluidly, so ratio matters more than exact pixels. Keep important detail and
          any text-safe zones inside the marked areas.
        </p>
        <div className="tg-spec-legend">
          <span>
            <strong>Ratio</strong> = width:height
          </span>
          <span>
            <strong>px</strong> = recommended export (w×h)
          </span>
          <span>JPG = photography · PNG = cut-out on transparent</span>
        </div>
      </header>

      {/* Hero */}
      <section className="tg-spec-section">
        <SectionTitle>1 · Hero Banner</SectionTitle>
        <Stencil specKey="hero" className="tg-spec-hero" />
      </section>

      {/* Categories */}
      <section className="tg-spec-section">
        <SectionTitle>2 · Shop by Category (×6)</SectionTitle>
        <div className="tg-home-categories">
          {Array.from({ length: 6 }).map((_, i) => (
            <div className="tg-home-category" key={i}>
              <span className="tg-home-category-circle" style={{ padding: 0, border: "none" }}>
                <Stencil specKey="category" className="tg-stencil--circle" />
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Feature grid */}
      <section className="tg-spec-section">
        <SectionTitle>3 · Feature Grid</SectionTitle>
        <div className="tg-home-feature-grid">
          <Stencil specKey="featurePortrait" className="tg-home-feature-portrait" />
          <Stencil specKey="featureWide" className="tg-home-feature-wide" />
          <Stencil specKey="featureSmall" className="tg-home-feature-small" />
          <Stencil specKey="featureSmall" className="tg-home-feature-small" />
        </div>
      </section>

      {/* Collections */}
      <section className="tg-spec-section">
        <SectionTitle>4 · Explore Collections</SectionTitle>
        <div className="tg-home-collections-grid">
          <Stencil specKey="collectionTall" className="tg-home-collection--tall" />
          <Stencil specKey="collectionWide" className="tg-home-collection--wide" />
          <Stencil specKey="collectionSmall" />
          <Stencil specKey="collectionSmall" />
        </div>
      </section>

      {/* Personas */}
      <section className="tg-spec-section">
        <SectionTitle>5 · Jewellery for Everyone (×3)</SectionTitle>
        <div className="tg-home-everyone-cards">
          <Stencil specKey="persona" className="tg-home-persona" />
          <Stencil specKey="persona" className="tg-home-persona" />
          <Stencil specKey="persona" className="tg-home-persona" />
        </div>
      </section>

      {/* Bespoke hero banner */}
      <section className="tg-spec-section">
        <SectionTitle>6 · Bespoke — Hero Banner (full-width)</SectionTitle>
        <Stencil specKey="bespoke" style={{ minHeight: 200 }} />
      </section>

      {/* Wedding alternating row */}
      <section className="tg-spec-section">
        <SectionTitle>7 · Wedding — Alternating Row (banner + 3 product shots)</SectionTitle>
        <div className="tg-home-duo">
          <Stencil specKey="weddingBanner" style={{ minHeight: 360 }} />
          <div style={{ display: "grid", gap: "0.75rem" }}>
            <Stencil specKey="weddingProduct" style={{ minHeight: 108 }} />
            <Stencil specKey="weddingProduct" style={{ minHeight: 108 }} />
            <Stencil specKey="weddingProduct" style={{ minHeight: 108 }} />
          </div>
        </div>
      </section>

      {/* Trio */}
      <section className="tg-spec-section">
        <SectionTitle>8 · Everyday / Statement / Light Luxury (×3)</SectionTitle>
        <div className="tg-home-trio">
          <Stencil specKey="trio" />
          <Stencil specKey="trio" />
          <Stencil specKey="trio" />
        </div>
      </section>

      {/* Gift */}
      <section className="tg-spec-section">
        <SectionTitle>9 · Find the Perfect Gift (×4)</SectionTitle>
        <div className="tg-home-gift-grid">
          <Stencil specKey="gift" />
          <Stencil specKey="gift" />
          <Stencil specKey="gift" />
          <Stencil specKey="gift" />
        </div>
      </section>

      {/* Trust signal icons */}
      <section className="tg-spec-section">
        <SectionTitle>10 · Trust Signal Icons (×8)</SectionTitle>
        <div className="tg-home-categories">
          {Array.from({ length: 8 }).map((_, i) => (
            <div className="tg-home-category" key={i}>
              <span
                className="tg-home-category-circle"
                style={{ padding: 0, border: "none", width: 96, height: 96 }}
              >
                <Stencil specKey="trustIcon" className="tg-stencil--circle" />
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Virtual + bottom row */}
      <section className="tg-spec-section">
        <SectionTitle>11 · Virtual Shopping + Bottom Row</SectionTitle>
        <div className="tg-home-virtual" style={{ marginBottom: "1rem" }}>
          <div />
          <Stencil specKey="virtual" style={{ aspectRatio: "3 / 2" }} />
        </div>
        <div className="tg-home-bottom">
          <div className="tg-home-insta-grid">
            <Stencil specKey="instagram" style={{ aspectRatio: "1 / 1" }} />
            <Stencil specKey="instagram" style={{ aspectRatio: "1 / 1" }} />
          </div>
          <div style={{ display: "grid", gap: "0.5rem" }}>
            <Stencil specKey="investBg" style={{ aspectRatio: "3 / 2" }} />
            <Stencil specKey="invest" style={{ maxWidth: "160px", aspectRatio: "9 / 19.5" }} />
          </div>
          <div />
        </div>
      </section>
    </div>
  );
};

export default ImageSpecSheet;
