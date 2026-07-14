import {
  Apple,
  ArrowRight,
  BadgeCheck,
  ChevronRight,
  Gem,
  Headphones,
  Heart,
  MapPin,
  Play,
  Receipt,
  RefreshCw,
  Repeat,
  Search,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Tag,
  Truck,
  User,
} from "lucide-react";
import React from "react";

import auraDiamondPendantImg from "../stories/assets/aura_diamond_pendant.png";
import bloomDropEarringsImg from "../stories/assets/bloom_drop_earrings.png";
import collectionBanglesImg from "../stories/assets/collections/trans/bangles.png";
import collectionChainsImg from "../stories/assets/collections/trans/chain.png";
import collectionEarringsImg from "../stories/assets/collections/trans/earrings.png";
import collectionPendantsImg from "../stories/assets/collections/trans/pendants.png";
import collectionRingsImg from "../stories/assets/collections/trans/ring.png";
import collectionStudsImg from "../stories/assets/collections/trans/stud.png";
import dailyWearCollectionImg from "../stories/assets/daily_wear_collection.png";
import giftCollectionImg from "../stories/assets/gift_collection.png";
import heroCarousel2Img from "../stories/assets/hero_carousel_2.png";
import heroMainImg from "../stories/assets/hero_main.png";
import keralaElaMinnumaniImg from "../stories/assets/kerala_ela_minnumani.png";
import modernMangalsutraImg from "../stories/assets/modern_mangalsutra.png";
import serenityBangleImg from "../stories/assets/serenity_bangle.png";
import tamilChokerImg from "../stories/assets/tamil_choker.png";
import tamilMangalyamThaliImg from "../stories/assets/tamil_mangalyam_thali.png";
import teluguBottuThaliImg from "../stories/assets/telugu_bottu_thali.png";
import empressRingImg from "../stories/assets/the_empress_ring.png";
import vanguardChronoWatchImg from "../stories/assets/vanguard_chrono_watch.png";

import "../styles/components/ecommerce-drawers.css";
import "../styles/templates/trichy-gold-home-page.css";

import { AlternatingSplitGallery } from "./AlternatingSplitGallery";
import { BannerCard } from "./BannerCard";
import { TrichyGold } from "./brands/TrichyGold";
import { Button } from "./Button";
import { Footer } from "./Footer";

// ==========================================
// Static content model for the home page.
// (Real imagery is swapped in later using the shared dimension spec —
//  see docs/specs/trichy-gold-home-page.md and the Image Spec Sheet story.)
// ==========================================

const navLinks = [
  "All Jewellery",
  "Gold",
  "Diamond",
  "Earrings",
  "Rings",
  "Bracelets",
  "Gold Coins",
  "Gifts",
  "Purchase Plan",
];

const categories = [
  { label: "Rings", img: collectionRingsImg },
  { label: "Earrings", img: collectionEarringsImg },
  { label: "Necklaces", img: collectionChainsImg },
  { label: "Bangles", img: collectionBanglesImg },
  { label: "Chains", img: collectionStudsImg },
  { label: "Mangalsutra", img: collectionPendantsImg },
];

const collections = [
  {
    title: "Turkish Collection",
    description: "A blend of tradition and elegance.",
    img: tamilChokerImg,
    variant: "tall" as const,
  },
  {
    title: "Heritage Collection",
    description: "Timeless designs, priceless legacy.",
    img: keralaElaMinnumaniImg,
    variant: "wide" as const,
  },
  {
    title: "Kerala Collection",
    description: "Rooted in golden tradition.",
    img: modernMangalsutraImg,
    variant: "small" as const,
  },
  {
    title: "Kolkata Collection",
    description: "Handcrafted beauty, reborn in nature.",
    img: tamilMangalyamThaliImg,
    variant: "small" as const,
  },
];

const personas = [
  { label: "Womens", img: dailyWearCollectionImg },
  { label: "Mens", img: vanguardChronoWatchImg },
  { label: "Kids", img: giftCollectionImg },
];

// Single-row alternating split gallery for the Wedding story (reused from the
// other Trichy Gold home page's Sacred Thali layout).
const weddingCollections = [
  {
    id: "wedding",
    title: "Wedding. Your Story. Your Design.",
    description:
      "Celebrate your special moments with complete bridal jewellery crafted just for you. From choker to haram, designed around your traditions.",
    bannerImage: tamilMangalyamThaliImg,
    products: [
      {
        title: "Bridal Temple Choker",
        subtitle: "22KT Gold, Temple Style",
        price: "₹1,45,000",
        imageUrl: tamilChokerImg,
        badgeText: "Bridal",
      },
      {
        title: "Heritage Layered Haram",
        subtitle: "22KT Gold, Multi-layer",
        price: "₹2,80,000",
        imageUrl: keralaElaMinnumaniImg,
      },
      {
        title: "Mangalyam Thali",
        subtitle: "22KT Gold, Handcrafted",
        price: "₹98,000",
        imageUrl: modernMangalsutraImg,
      },
    ],
  },
];

const trioBanners = [
  {
    title: "Everyday Essential",
    subtitle: "Timeless pieces for your everyday shine.",
    img: heroCarousel2Img,
  },
  { title: "Statement Styles", subtitle: "Bold designs that define you.", img: empressRingImg },
  {
    title: "Everyday Light Luxury",
    subtitle: "Feather light for every day.",
    img: dailyWearCollectionImg,
  },
];

const giftItems = [
  {
    title: "Birthday Sparkles",
    subtitle: "The gift of joy, wrapped with love.",
    img: bloomDropEarringsImg,
  },
  { title: "Love That Stands", subtitle: "The test of time.", img: serenityBangleImg },
  { title: "Anniversary Gold", subtitle: "Celebrate the milestones.", img: auraDiamondPendantImg },
  { title: "Festive Treasures", subtitle: "Auspicious gifting picks.", img: teluguBottuThaliImg },
];

const trustSignals = [
  { icon: <BadgeCheck size={30} strokeWidth={1.5} />, label: "BIS Hallmarked" },
  { icon: <Receipt size={30} strokeWidth={1.5} />, label: "Bill Certified" },
  { icon: <Repeat size={30} strokeWidth={1.5} />, label: "Lifetime Exchange" },
  { icon: <Truck size={30} strokeWidth={1.5} />, label: "Free & Insured Shipping" },
  { icon: <ShieldCheck size={30} strokeWidth={1.5} />, label: "Secure Payments" },
  { icon: <RefreshCw size={30} strokeWidth={1.5} />, label: "Easy Returns" },
  { icon: <Headphones size={30} strokeWidth={1.5} />, label: "Dedicated Support" },
  { icon: <Tag size={30} strokeWidth={1.5} />, label: "Transparent Pricing" },
];

const footerLinkGroups = [
  {
    title: "Shop",
    items: [
      { label: "All Jewellery", href: "#" },
      { label: "Rings", href: "#" },
      { label: "Earrings", href: "#" },
      { label: "Necklaces", href: "#" },
      { label: "Bracelets", href: "#" },
      { label: "Chains", href: "#" },
    ],
  },
  {
    title: "Collections",
    items: [
      { label: "Heritage Collection", href: "#" },
      { label: "Turkish Collection", href: "#" },
      { label: "Kerala Collection", href: "#" },
      { label: "Antique Collection", href: "#" },
      { label: "Bridal Collection", href: "#" },
      { label: "Everyday Wear", href: "#" },
    ],
  },
  {
    title: "Customer Care",
    items: [
      { label: "About Us", href: "#" },
      { label: "FAQ", href: "#" },
      { label: "Shipping & Delivery", href: "#" },
      { label: "Returns & Refunds", href: "#" },
      { label: "Lifetime Exchange", href: "#" },
      { label: "Contact Us", href: "#" },
    ],
  },
];

// Small helper to keep the many image tiles consistent + DRY.
interface TileProps {
  img: string;
  alt: string;
  className?: string;
  overlay?: "side" | "bottom";
  bodyAlign?: "center" | "bottom" | "between";
  /** Corner treatment: standard rounded (default) or a subtler, slightly-rounded radius. */
  radius?: "default" | "sm";
  children: React.ReactNode;
}

const Tile: React.FC<TileProps> = ({
  img,
  alt,
  className,
  overlay = "bottom",
  bodyAlign = "bottom",
  radius = "default",
  children,
}) => (
  <a
    href="#"
    className={`tg-home-tile${radius === "sm" ? " tg-home-tile--radius-sm" : ""}${className ? ` ${className}` : ""}`}
  >
    <img src={img} alt={alt} className="tg-home-tile-img" loading="lazy" />
    <span
      className={`tg-home-tile-overlay${overlay === "bottom" ? " tg-home-tile-overlay--bottom" : ""}`}
      aria-hidden="true"
    />
    <span
      className={`tg-home-tile-body${
        bodyAlign === "bottom"
          ? " tg-home-tile-body--bottom"
          : bodyAlign === "between"
            ? " tg-home-tile-body--between"
            : ""
      }`}
    >
      {children}
    </span>
  </a>
);

const SectionHeading: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="tg-home-heading">
    <h2 className="tg-home-heading-text">{children}</h2>
  </div>
);

export const TrichyGoldHomePage: React.FC = () => {
  return (
    <div className="tg-home">
      {/* 1. Announcement ticker */}
      <div className="tg-home-ticker">
        <div className="tg-home-ticker-inner">
          <span className="tg-home-ticker-dot">◆</span>
          <span className="tg-home-ticker-rate">
            Gold Rate Today — <strong>22K: ₹18,665/g</strong> | <strong>24K: ₹20,214/g</strong>
          </span>
        </div>
      </div>

      {/* 2. Header */}
      <header className="tg-home-header">
        <div className="tg-home-header-inner">
          <a href="#" className="tg-home-logo" aria-label="Trichy Gold home">
            <TrichyGold width={120} height={66} variant="full" />
          </a>

          <label className="tg-home-search">
            <Search size={18} />
            <input type="text" placeholder="Search for gold, diamond, earrings, rings..." />
          </label>

          <nav className="tg-home-actions" aria-label="Account">
            <a href="#" className="tg-home-action">
              <MapPin size={20} />
              <span className="tg-home-action-label">Stores</span>
            </a>
            <a href="#" className="tg-home-action">
              <Heart size={20} />
              <span className="tg-home-action-label">Wishlist</span>
            </a>
            <a href="#" className="tg-home-action">
              <User size={20} />
              <span className="tg-home-action-label">Account</span>
            </a>
            <a href="#" className="tg-home-action">
              <ShoppingBag size={20} />
              <span className="tg-home-action-badge">0</span>
              <span className="tg-home-action-label">Cart</span>
            </a>
          </nav>
        </div>
      </header>

      {/* 3. Primary category nav */}
      <nav className="tg-home-nav" aria-label="Primary">
        <ul className="tg-home-nav-list">
          {navLinks.map(link => (
            <li key={link}>
              <a href="#" className="tg-home-nav-link">
                {link}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* 4. Hero */}
      <section className="tg-home-hero">
        <div className="tg-home-hero-media">
          <img src={heroMainImg} alt="Model wearing gold jewellery" className="tg-home-hero-img" />
          <span className="tg-home-hero-overlay" aria-hidden="true" />
        </div>
        <div className="tg-home-hero-content">
          <h1 className="tg-home-hero-title">
            Timeless Gold.
            <span className="tg-home-hero-title-accent">Treasure Forever.</span>
          </h1>
          <p className="tg-home-hero-text">
            Exquisite 22K BIS Hallmarked gold jewellery for every precious moment.
          </p>
          <Button
            variant="primary"
            shape="rect"
            icon={<ArrowRight size={18} />}
            iconPosition="right"
          >
            Explore Collections
          </Button>
        </div>
      </section>

      <main className="tg-home-main">
        {/* 5. Shop by category — on a surface band to anchor the page under the hero */}
        <section className="tg-home-band">
          <div className="tg-home-container">
            <SectionHeading>Shop by Category</SectionHeading>
            <div className="tg-home-categories">
              {categories.map(cat => (
                <a href="#" className="tg-home-category" key={cat.label}>
                  <span className="tg-home-category-circle">
                    <img src={cat.img} alt={cat.label} loading="lazy" />
                  </span>
                  <span className="tg-home-category-label">{cat.label}</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Feature bento grid */}
        <section className="tg-home-section tg-home-container">
          <div className="tg-home-feature-grid">
            <Tile
              img={heroCarousel2Img}
              alt="Signature look of the season"
              className="tg-home-feature-portrait"
              overlay="side"
              bodyAlign="bottom"
            >
              <h3 className="tg-home-tile-title">The Signature Edit</h3>
            </Tile>
            <Tile
              img={serenityBangleImg}
              alt="Stunning bangles"
              className="tg-home-feature-wide"
              bodyAlign="center"
            >
              <h3 className="tg-home-tile-title">Stunning Bangles</h3>
            </Tile>
            <Tile
              img={bloomDropEarringsImg}
              alt="Stunning earrings"
              className="tg-home-feature-small"
            >
              <h3 className="tg-home-tile-title tg-home-tile-title--sm">Stunning Earrings</h3>
            </Tile>
            <Tile img={empressRingImg} alt="Sleek rings" className="tg-home-feature-small">
              <h3 className="tg-home-tile-title tg-home-tile-title--sm">Sleek Rings</h3>
            </Tile>
          </div>
        </section>

        {/* 7. Explore collections */}
        <section className="tg-home-section tg-home-container">
          <SectionHeading>Explore Collections</SectionHeading>
          <div className="tg-home-collections-grid">
            {collections.map(col => (
              <Tile
                key={col.title}
                img={col.img}
                alt={col.title}
                overlay="side"
                bodyAlign="between"
                className={
                  col.variant === "tall"
                    ? "tg-home-collection--tall"
                    : col.variant === "wide"
                      ? "tg-home-collection--wide"
                      : undefined
                }
              >
                <span>
                  <h3 className="tg-home-tile-title tg-home-tile-title--sm">{col.title}</h3>
                  <p className="tg-home-tile-desc">{col.description}</p>
                </span>
                <span className="tg-home-collection-link">
                  Explore Collection <ChevronRight size={14} />
                </span>
              </Tile>
            ))}
          </div>
        </section>

        {/* 8. Jewellery for everyone */}
        <section className="tg-home-section tg-home-container">
          <div className="tg-home-everyone">
            <div className="tg-home-everyone-intro">
              <h2>Jewellery for Everyone</h2>
              <p>
                From stunning diamonds to handcrafted golden creations, with us, you can find it
                all.
              </p>
            </div>
            <div className="tg-home-everyone-cards">
              {personas.map(persona => (
                <Tile
                  key={persona.label}
                  img={persona.img}
                  alt={persona.label}
                  className="tg-home-persona"
                >
                  <h3 className="tg-home-tile-title tg-home-tile-title--sm">{persona.label}</h3>
                  <span className="tg-home-collection-link">
                    Explore <ChevronRight size={14} />
                  </span>
                </Tile>
              ))}
            </div>
          </div>
        </section>

        {/* 9. Bespoke — full-bleed hero banner directly below Jewellery for Everyone */}
        <section className="tg-home-section tg-home-container">
          <BannerCard
            variant="hero"
            title="Bespoke Jewellery & Name Pendants"
            description="Create your dream piece from scratch. Choose your script (Tamil, Arabic, English, Hindi, Malayalam), gold purity (18K/22K/24K), and stone settings. Starting from ₹24,999 with free design consultation."
            imageUrl={giftCollectionImg}
            imageAlt="Bespoke gold name pendant presented in a gift box"
            actionButton={<Button variant="primary">Start Customizing</Button>}
          />
        </section>

        {/* 10. Wedding — standalone single-row alternating split gallery */}
        <section className="tg-home-section tg-home-container">
          <AlternatingSplitGallery collections={weddingCollections} onProductClick={() => {}} />
        </section>

        {/* 11. Trio banners */}
        <section className="tg-home-section tg-home-container">
          <div className="tg-home-trio">
            {trioBanners.map(banner => (
              <Tile key={banner.title} img={banner.img} alt={banner.title} overlay="side">
                <h3 className="tg-home-tile-title tg-home-tile-title--sm">{banner.title}</h3>
                <p className="tg-home-tile-desc">{banner.subtitle}</p>
                <span className="tg-home-collection-link">
                  Shop Now <ChevronRight size={14} />
                </span>
              </Tile>
            ))}
          </div>
        </section>

        {/* 11. Gifting */}
        <section className="tg-home-section tg-home-container">
          <SectionHeading>Find the Perfect Gift</SectionHeading>
          <div className="tg-home-gift-grid">
            {giftItems.map(gift => (
              <Tile key={gift.title} img={gift.img} alt={gift.title} overlay="side" radius="sm">
                <h3 className="tg-home-tile-title tg-home-tile-title--sm">{gift.title}</h3>
                <p className="tg-home-tile-desc">{gift.subtitle}</p>
              </Tile>
            ))}
          </div>
        </section>
      </main>

      {/* 12. Trust strip */}
      <section className="tg-home-trust" aria-label="Why shop with us">
        <div className="tg-home-trust-inner">
          {trustSignals.map(signal => (
            <div className="tg-home-trust-item" key={signal.label}>
              {signal.icon}
              <span className="tg-home-trust-label">{signal.label}</span>
            </div>
          ))}
        </div>
      </section>

      <div className="tg-home-main">
        {/* 13. Virtual shopping */}
        <section className="tg-home-section tg-home-container">
          <div className="tg-home-virtual">
            <div className="tg-home-virtual-text">
              <h2>Virtual Shopping</h2>
              <p>
                Experience jewellery like never before. Connect with our expert advisors from the
                comfort of your home.
              </p>
              <ul className="tg-home-virtual-features">
                <li>
                  <Play size={16} /> Live Video Consultation
                </li>
                <li>
                  <Gem size={16} /> Personalised Recommendations
                </li>
                <li>
                  <ShieldCheck size={16} /> Secure Transactions
                </li>
                <li>
                  <Smartphone size={16} /> Real-Time Product Demos
                </li>
              </ul>
              <Button
                variant="primary"
                shape="rect"
                icon={<ArrowRight size={18} />}
                iconPosition="right"
              >
                Shop Virtually
              </Button>
            </div>
            <div className="tg-home-virtual-img">
              <img
                src={dailyWearCollectionImg}
                alt="Advisor on a virtual shopping call"
                loading="lazy"
              />
            </div>
          </div>
        </section>

        {/* 14. Bottom row */}
        <section className="tg-home-section tg-home-container">
          <div className="tg-home-bottom">
            <div className="tg-home-panel">
              <p className="tg-home-panel-title">Loved by Thousands</p>
              <div className="tg-home-stars">★★★★★</div>
              <p className="tg-home-review-text">
                “The design is so elegant and the finishing is flawless. Totally in love with my
                purchase!”
              </p>
              <div className="tg-home-review-author">Priya Sharma</div>
              <div className="tg-home-review-tag">Verified Buyer</div>
            </div>

            <div className="tg-home-panel">
              <p className="tg-home-panel-title">From Our Instagram @trichygold</p>
              <div className="tg-home-insta-grid">
                {[modernMangalsutraImg, tamilChokerImg].map((img, idx) => (
                  <a href="#" className="tg-home-insta-thumb" key={idx}>
                    <img src={img} alt="Instagram reel" loading="lazy" />
                    <span className="tg-home-insta-play">
                      <Play size={28} fill="currentColor" />
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <div className="tg-home-panel">
              <p className="tg-home-panel-title">Invest in Gold</p>
              <div className="tg-home-invest">
                <div className="tg-home-invest-copy">
                  <h3>Secure Tomorrow</h3>
                  <p>Start a smart gold savings plan and buy in flexible instalments, anytime.</p>
                  <div className="tg-home-badges">
                    <a href="#" className="tg-home-badge">
                      <Play size={16} /> Google Play
                    </a>
                    <a href="#" className="tg-home-badge">
                      <Apple size={16} /> App Store
                    </a>
                  </div>
                </div>
                <div className="tg-home-phone">₹10,962</div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* 15. Footer */}
      <Footer
        logo={<TrichyGold width={130} height={72} />}
        brandDescription="Timeless beauty, trady forever. Trichy Gold crafts BIS hallmarked gold and diamond jewellery for every precious moment."
        linkGroups={footerLinkGroups}
        socialLinks={[]}
        copyrightText="© 2026 Trichy Gold. All rights reserved."
      />
    </div>
  );
};

export default TrichyGoldHomePage;
