import type { Meta, StoryObj } from "@storybook/react";
import React from "react";

// Collections — shared by Shameem Nilofer (styling variations + options)
import collectionA from "../assets/images/collections/collection-a.png";
import collectionB from "../assets/images/collections/collection-b.png";
import collectionD from "../assets/images/collections/collection-d.png";
import collectionE from "../assets/images/collections/collection-e.png";
import collectionF from "../assets/images/collections/collection-f.png";
import collectionV1t from "../assets/images/collections/v1t.png";
import collectionV2 from "../assets/images/collections/v2.png";
import collectionV3t from "../assets/images/collections/v3t.png";

// Diamond section — shared by Shameem Nilofer
import diamond03 from "../assets/images/diamond-section/diamond-03.png";
import diamond04 from "../assets/images/diamond-section/diamond-04.png";
import diamond05 from "../assets/images/diamond-section/diamond-05.png";

interface Shot {
  label: string;
  src: string;
}

interface SpecGroup {
  /** Spec container this ratio maps to (see docs/specs/trichy-gold-home-page.md) */
  slot: string;
  /** CSS aspect-ratio matching the spec */
  aspectRatio: string;
  shots: Shot[];
}

// Only images whose W/H ratio matches a home-page spec container are included.
const specGroups: SpecGroup[] = [
  {
    slot: "#7 · Collection — Heritage (wide) · 21:8",
    aspectRatio: "21 / 8",
    shots: [
      { label: "v1t", src: collectionV1t },
      { label: "v2", src: collectionV2 },
      { label: "v3t", src: collectionV3t },
    ],
  },
  {
    slot: "#1 · Hero Banner · 5:2",
    aspectRatio: "5 / 2",
    shots: [{ label: "diamond-05", src: diamond05 }],
  },
  {
    slot: "#5 · Feature — Earrings / Rings · 5:3",
    aspectRatio: "5 / 3",
    shots: [
      { label: "diamond-03", src: diamond03 },
      { label: "diamond-04", src: diamond04 },
    ],
  },
  {
    slot: "#15/#19 · Virtual Shopping / Invest Panel · 3:2",
    aspectRatio: "3 / 2",
    shots: [
      { label: "collection-a", src: collectionA },
      { label: "collection-b", src: collectionB },
      { label: "collection-d", src: collectionD },
      { label: "collection-e", src: collectionE },
      { label: "collection-f", src: collectionF },
    ],
  },
];

const Gallery: React.FC<{ group: SpecGroup }> = ({ group }) => (
  <section style={{ marginBottom: "3rem" }}>
    <h2
      style={{
        fontFamily: "'Cormorant Garamond', serif",
        fontSize: "1.5rem",
        fontWeight: 600,
        color: "#1a1a1a",
        borderBottom: "2px solid #C9A24B",
        paddingBottom: "0.5rem",
        marginBottom: "1.5rem",
      }}
    >
      {group.slot} <span style={{ color: "#C9A24B", fontSize: "0.95rem" }}>({group.shots.length})</span>
    </h2>
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
        gap: "1.25rem",
      }}
    >
      {group.shots.map(shot => (
        <figure
          key={shot.label}
          style={{
            margin: 0,
            borderRadius: "12px",
            overflow: "hidden",
            boxShadow: "0 4px 18px rgba(0,0,0,0.12)",
            background: "#fff",
          }}
        >
          <img
            src={shot.src}
            alt={shot.label}
            style={{
              width: "100%",
              aspectRatio: group.aspectRatio,
              objectFit: "cover",
              display: "block",
            }}
          />
          <figcaption
            style={{
              padding: "0.6rem 0.9rem",
              fontFamily: "'Outfit', sans-serif",
              fontSize: "0.85rem",
              color: "#555",
              letterSpacing: "0.02em",
            }}
          >
            {shot.label}
          </figcaption>
        </figure>
      ))}
    </div>
  </section>
);

const ReviewBoard: React.FC = () => (
  <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "2rem" }}>
    <header style={{ marginBottom: "2.5rem" }}>
      <h1
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "2.5rem",
          fontWeight: 700,
          color: "#1a1a1a",
          margin: 0,
        }}
      >
        Trichy Gold — Imagery Review
      </h1>
      <p style={{ fontFamily: "'Outfit', sans-serif", color: "#777", marginTop: "0.5rem" }}>
        Assets from Shameem Nilofer that match the home-page image spec, shown at their correct
        aspect ratios. Five 2:3 portrait shots were omitted — they fit no spec container.
      </p>
    </header>
    {specGroups.map(group => (
      <Gallery key={group.slot} group={group} />
    ))}
  </div>
);

const meta: Meta<typeof ReviewBoard> = {
  title: "Review/Trichy Gold Imagery",
  component: ReviewBoard,
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;
type Story = StoryObj<typeof ReviewBoard>;

export const SpecFittingImagery: Story = {};
