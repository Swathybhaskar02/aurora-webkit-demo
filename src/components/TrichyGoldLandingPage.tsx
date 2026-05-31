import { Gift, Gem, Instagram, Facebook } from "lucide-react";
import React from "react";
import { BannerCard } from "./BannerCard";
import { Button } from "./Button";
import { CardGallery } from "./CardGallery";
import { ProductCarousel, ImageCarousel } from "./Carousel";
import { CenterBannerGallery } from "./CenterBannerGallery";
import { CollectionCard } from "./CollectionCard";
import { Footer } from "./Footer";
import { NavBar } from "./NavBar";
import { TimelineGallery } from "./TimelineGallery";
import { TrichyGold } from "./brands/TrichyGold";
import "../styles/templates/trichy-gold-landing-page.css";

// Assets
import auraDiamondPendantImg from "../stories/assets/aura_diamond_pendant.png";
import bloomDropEarringsImg from "../stories/assets/bloom_drop_earrings.png";
import collectionBanglesImg from "../stories/assets/collections/trans/bangles.png";
import collectionChainsImg from "../stories/assets/collections/trans/chain.png";
import collectionEarringsImg from "../stories/assets/collections/trans/earrings.png";
import collectionPendantsImg from "../stories/assets/collections/trans/pendants.png";
import collectionRingsImg from "../stories/assets/collections/trans/ring.png";
import collectionStudsImg from "../stories/assets/collections/trans/stud.png";
import serenityBangleImg from "../stories/assets/serenity_bangle.png";
import starlightEternityRingImg from "../stories/assets/starlight_eternity_ring.png";
import empressRingImg from "../stories/assets/the_empress_ring.png";
import vanguardChronoWatchImg from "../stories/assets/vanguard_chrono_watch.png";

// ==========================================
// MOCK DATA BASED ON BUSINESS_REQ.TXT
// ==========================================

const navItems = [
  {
    label: "22KT Jewellery",
    href: "#",
    navMenu: {
      tabGroups: [
        {
          label: "Style",
          cards: [
            { title: "Temple Jewellery", subtitle: "Divine traditional craftsmanship", link: "#" },
            { title: "Turkish Jewellery", subtitle: "Intricate modern fusion", link: "#" },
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
        { title: "Kerala Designs", icon: <Gem size={16} />, link: "#" },
        { title: "Antique Jewellery", icon: <Gem size={16} />, link: "#" },
      ],
      cta: { title: "Explore 22KT", buttonText: "Shop Now", link: "#" },
    },
  },
  {
    label: "18KT Italian",
    href: "#",
    navMenu: {
      cards: [
        { title: "Minimal Chains", subtitle: "Everyday Italian elegance", link: "#" },
        { title: "Office Wear", subtitle: "Professional luxury", link: "#" },
      ],
      gridItems: [
        { title: "Contemporary Rings", icon: <Gem size={16} />, link: "#" },
        { title: "Modern Earrings", icon: <Gem size={16} />, link: "#" },
      ],
      cta: { title: "Explore Italian Collection", buttonText: "Shop 18KT", link: "#" },
    },
  },
  { label: "Diamonds", href: "#" },
  { label: "Wedding Thali", href: "#" },
  { label: "Custom Jewellery", href: "#" },
  { label: "Gifting", href: "#" },
];

const heroImages = [
  { src: collectionRingsImg, alt: "Bridal Jewellery" },
  { src: empressRingImg, alt: "Diamond Collection" },
  { src: bloomDropEarringsImg, alt: "22KT Gold Collection" },
];

const featuredProducts = [
  {
    title: "The Empress Ring",
    subtitle: "22KT Yellow Gold, 1.5ct Solitaire",
    price: "$4,500",
    imageUrl: empressRingImg,
    badgeText: "Bridal",
  },
  {
    title: "Bloom Drop Earrings",
    subtitle: "22KT Rose Gold, Floral Clusters",
    price: "$3,200",
    imageUrl: bloomDropEarringsImg,
  },
  {
    title: "Serenity Bangle",
    subtitle: "22KT White Gold, Mesh Overlay",
    price: "$2,800",
    imageUrl: serenityBangleImg,
  },
  {
    title: "Aura Diamond Pendant",
    subtitle: "Platinum, Pear-cut Solitaire",
    price: "$5,100",
    imageUrl: auraDiamondPendantImg,
    badgeText: "New",
  },
  {
    title: "Starlight Eternity Ring",
    subtitle: "18KT White Gold, Pave Band",
    price: "$6,200",
    imageUrl: starlightEternityRingImg,
  },
  {
    title: "Vanguard Chrono Watch",
    subtitle: "18KT Gold Accents",
    price: "$8,900",
    imageUrl: vanguardChronoWatchImg,
  },
  {
    title: "Royal Ruby Necklace",
    subtitle: "22KT Gold, Antique Finish",
    price: "$7,500",
    imageUrl: collectionPendantsImg,
    badgeText: "Bestseller",
  },
];

const timelineNodes = [
  {
    id: "22kt",
    label: "22KT Traditional",
    content: (
      <div className="tg-timeline-node-wrapper">
        <CenterBannerGallery
          style={{ width: "100%", maxWidth: "1100px" }}
          title="22KT Traditional Masterpieces"
          subtitle="Heritage styling and temple craftsmanship."
          collection={{
            title: "Bridal Classics",
            description: "Timeless 22KT pieces.",
            imageUrl: collectionRingsImg,
            actionButton: <Button variant="secondary">View Full List</Button>,
          }}
          products={featuredProducts.slice(0, 7).map((p, i) => {
            const { price, ...rest } = p;
            return { ...rest, id: i };
          })}
        />
      </div>
    ),
  },
  {
    id: "18kt",
    label: "18KT Italian Modern",
    content: (
      <div className="tg-timeline-node-wrapper">
        <CenterBannerGallery
          style={{ width: "100%", maxWidth: "1100px" }}
          title="18KT Italian Modern"
          subtitle="Lightweight elegance for everyday luxury."
          collection={{
            title: "Italian Chic",
            description: "Modern chains and office wear.",
            imageUrl: collectionChainsImg,
            actionButton: <Button variant="secondary">View Full List</Button>,
          }}
          products={featuredProducts.slice(0, 7).map((p, i) => {
            const { price, ...rest } = p;
            return { ...rest, id: i };
          })}
        />
      </div>
    ),
  },
  {
    id: "diamonds",
    label: "Diamond Luxury",
    content: (
      <div className="tg-timeline-node-wrapper">
        <CenterBannerGallery
          style={{ width: "100%", maxWidth: "1100px" }}
          title="Diamond Luxury"
          subtitle="Brilliant solitaires and heritage uncut diamonds."
          collection={{
            title: "The Diamond Room",
            description: "Exceptional clarity and cut.",
            imageUrl: collectionPendantsImg,
            actionButton: <Button variant="secondary">View Full List</Button>,
          }}
          products={featuredProducts.slice(0, 7).map((p, i) => {
            const { price, ...rest } = p;
            return { ...rest, id: i };
          })}
        />
      </div>
    ),
  },
];

const styleCollections = [
  { title: "Temple Jewellery", imageUrl: collectionRingsImg },
  { title: "Turkish Jewellery", imageUrl: collectionEarringsImg },
  { title: "Kerala Designs", imageUrl: collectionBanglesImg },
  { title: "Antique Jewellery", imageUrl: collectionPendantsImg },
  { title: "Rajkot Designs", imageUrl: collectionChainsImg },
  { title: "Calcutta Designs", imageUrl: collectionStudsImg },
];

export const TrichyGoldLandingPage = () => {
  const footerLinkGroups = [
    {
      title: "Collections",
      items: [
        { label: "22KT Turkish Jewellery", href: "#" },
        { label: "22KT Bridal Temple Sets", href: "#" },
        { label: "18KT Italian Minimal", href: "#" },
        { label: "Classic Solitaires", href: "#" },
      ],
    },
    {
      title: "Services",
      items: [
        { label: "Bespoke Pendants", href: "#" },
        { label: "Wedding Thali Designs", href: "#" },
        { label: "Boutique Appointment", href: "#" },
        { label: "Lifetime Exchange", href: "#" },
      ],
    },
    {
      title: "Support",
      items: [
        { label: "Insured Shipping", href: "#" },
        { label: "Bespoke Jewellery Care", href: "#" },
        { label: "Frequently Asked Questions", href: "#" },
        { label: "Contact Concierge", href: "#" },
      ],
    },
  ];

  const footerSocials = [
    { icon: <Instagram size={20} />, href: "#", label: "Instagram" },
    { icon: <Facebook size={20} />, href: "#", label: "Facebook" },
  ];

  return (
    <>
      <div className="tg-landing-page-root">
        {/* Navigation */}
        <NavBar items={navItems} />

        {/* 1. Hero Banner - Luxury Visual Showcase */}
        <section className="tg-hero-section">
          <ImageCarousel images={heroImages} autoPlayInterval={6000} className="h-full w-full" />

          <div className="tg-hero-overlay">
            <h1 className="tg-hero-title">
              <span className="tg-hero-title-accent">Trichy Gold</span>
            </h1>
            <p className="tg-hero-subtitle">
              A premium jewellery destination specializing in 22KT traditional masterpieces, modern
              18KT Italian designs, and bespoke Wedding Thali collections.
            </p>
            <div className="tg-hero-action">
              <Button variant="primary">
                Explore Collections
              </Button>
            </div>
          </div>
        </section>

        {/* 2. Quick Visual Categories (Overlaps Hero slightly) */}
        <section className="tg-quick-categories-container">
          <div className="tg-quick-categories-list">
            {[
              { title: "RINGS", img: collectionRingsImg },
              { title: "NECKLACES", img: collectionPendantsImg },
              { title: "EARRINGS", img: collectionEarringsImg },
              { title: "BANGLES", img: collectionBanglesImg },
              { title: "BRIDAL", img: empressRingImg },
            ].map((cat, idx) => (
              <a href="#" key={idx} className="tg-category-item">
                <div className="tg-category-img-wrapper">
                  <img
                    src={cat.img}
                    alt={cat.title}
                    className="tg-category-img"
                  />
                </div>
                <span className="tg-category-label">
                  {cat.title}
                </span>
              </a>
            ))}
          </div>
        </section>

        {/* 3. Interactive Collections Section (Timeline + CenterBannerGallery) */}
        <section>
          <TimelineGallery nodes={timelineNodes} />
        </section>

        <div className="tg-main-content-container">
          {/* 3. Style Collections (Grid) */}
          <section>
            <div className="tg-section-header">
              <h2 className="tg-section-title">Regional Craftsmanship</h2>
              <p className="tg-section-subtitle">Visual entry points into specialized artistry.</p>
            </div>
            <CardGallery
              layout="grid"
              columns={{ sm: 1, md: 2, lg: 3 }}
            >
              {styleCollections.map((col, idx) => (
                <CollectionCard
                  key={idx}
                  title={col.title}
                  imageUrl={col.imageUrl}
                  frameVariant="raw"
                  href="#"
                />
              ))}
            </CardGallery>
          </section>

          {/* 4. Occasion Shopping (CardGallery) */}
          <section>
            <CardGallery
              layout="grid"
              columns={{ sm: 1, md: 3, lg: 3 }}
              title="Shop by Occasion"
              subtitle="Find the perfect piece for your special moments."
            >
              <BannerCard
                variant="hero"
                title="Bridal Perfection"
                description="The ultimate collection for your big day."
                actionButton={<Button variant="primary">Shop Bridal</Button>}
                imageUrl={empressRingImg}
              />
              <BannerCard
                variant="hero"
                title="Party Wear"
                description="Stand out with our modern 18KT statement pieces."
                actionButton={<Button variant="primary">Shop Party</Button>}
                imageUrl={auraDiamondPendantImg}
              />
              <BannerCard
                variant="hero"
                title="Daily Wear"
                description="Lightweight elegance for your everyday luxury."
                actionButton={<Button variant="primary">Shop Daily</Button>}
                imageUrl={serenityBangleImg}
              />
            </CardGallery>
          </section>

          {/* 6. Customisation Highlight (BannerCard) */}
          <section>
            <BannerCard
              variant="split"
              title="Custom Name Pendants & Bespoke Jewellery"
              description="Design your dream jewellery. Choose your language (Tamil, Arabic, English, Hindi, Malayalam), font, gold purity, and diamonds. Our experts will craft it to perfection based on your exact budget and weight requirements."
              imageUrl={bloomDropEarringsImg}
              actionButton={
                <Button variant="primary">
                  Start Customizing
                </Button>
              }
            />
          </section>

          {/* 7. Gifting Showcase */}
          <section>
            <div className="tg-section-header">
              <Gift size={40} className="tg-section-icon" />
              <h2 className="tg-section-title">The Gift of Gold</h2>
              <p className="tg-section-subtitle">
                Premium packaging, personalized messages, and emotion-driven collections.
              </p>
            </div>
            <CardGallery layout="grid" columns={{ sm: 1, md: 2, lg: 4 }}>
              <CollectionCard
                title="Wedding Gifts"
                imageUrl={collectionBanglesImg}
                frameVariant="dome"
              />
              <CollectionCard
                title="Anniversary"
                imageUrl={collectionPendantsImg}
                frameVariant="dome"
              />
              <CollectionCard
                title="Baby & Birth"
                imageUrl={collectionStudsImg}
                frameVariant="dome"
              />
              <CollectionCard
                title="Corporate & Premium"
                imageUrl={collectionChainsImg}
                frameVariant="dome"
              />
            </CardGallery>
          </section>
        </div>

        {/* Footer */}
        <Footer
          logo={<TrichyGold width={130} height={72} />}
          brandDescription="Trichy Gold is a legacy brand crafting premium 22KT South Indian masterpieces, modern 18KT Italian designs, and custom name pendants for your special moments."
          linkGroups={footerLinkGroups}
          socialLinks={footerSocials}
          showNewsletter={true}
          copyrightText="© 2026 Trichy Gold. All rights reserved. Powered by Aurora."
        />
      </div>
    </>
  );
};
