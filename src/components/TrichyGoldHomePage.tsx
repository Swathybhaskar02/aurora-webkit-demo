import {
  Apple,
  ArrowRight,
  BadgeCheck,
  ChevronDown,
  ChevronRight,
  Gem,
  Headphones,
  Heart,
  Home,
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
// Client-generated section imagery (see docs/specs/trichy-gold-image-prompts.md)
import heritageCollectionImg from "../assets/images/collections/antique/desktop.jpg";
import heroGenImg from "../stories/assets/generated/hero.png";
import keralaCollectionImg from "../assets/images/collections/kerala/desktop.jpg";
import kolkataCollectionImg from "../assets/images/collections/kolkata/desktop.jpg";
import personaKidsImg from "../assets/images/personas/kids/desktop.jpg";
import personaMenImg from "../assets/images/personas/mens/desktop.jpg";
import personaWomenImg from "../assets/images/personas/womens/desktop.jpg";
import signatureEditImg from "../stories/assets/generated/signature_edit.png";
import sleekRingsImg from "../stories/assets/generated/sleek_rings.png";
import stunningBanglesImg from "../stories/assets/generated/stunning_bangles.png";
import stunningEarringsImg from "../stories/assets/generated/stunning_earrings.png";
import turkishCollectionImg from "../assets/images/collections/turkish/desktop.jpg";
import investBgDesktopImg from "../assets/images/invest/bg-desktop.jpg";
import investBgMobileImg from "../assets/images/invest/bg-mobile.jpg";
import investAppMockupImg from "../assets/images/invest/app-mockup.png";
import weddingBannerImg from "../assets/images/wedding/banner-desktop.jpg";
import weddingKeralaMinnuImg from "../assets/images/wedding/kerala-minnu.jpg";
import weddingTeluguThaliImg from "../assets/images/wedding/telugu-thali.jpg";
import weddingTempleNecklaceImg from "../assets/images/wedding/temple-necklace.jpg";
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
import starlightRingImg from "../stories/assets/starlight_eternity_ring.png";
import modernMangalsutraImg from "../stories/assets/modern_mangalsutra.png";
import serenityBangleImg from "../stories/assets/serenity_bangle.png";
import tamilChokerImg from "../stories/assets/tamil_choker.png";
import teluguBottuThaliImg from "../stories/assets/telugu_bottu_thali.png";
import empressRingImg from "../stories/assets/the_empress_ring.png";

// Trio banner imagery — Everyday / Statement / Light (home page spec #13, 880×400 desktop)
import everydayEssentialBannerImg from "../assets/images/everyday-essential/desktop.jpg";
import everydayLightBannerImg from "../assets/images/everyday-light/desktop.jpg";
import statementStylesBannerImg from "../assets/images/statement-styles/desktop.jpg";

// Bespoke — full-width hero banner (home page spec #10, 2560×512 · 5:1 desktop)
import bespokeBannerImg from "../assets/images/bespoke/desktop.jpg";

// Gift tiles — Find the Perfect Gift (home page spec #14, 660×400 · 8:5 desktop)
import giftBirthdayImg from "../assets/images/gifts/birthday/desktop.jpg";
import giftAnniversaryImg from "../assets/images/gifts/anniversary/desktop.jpg";
import giftCorporateImg from "../assets/images/gifts/corporate/desktop.jpg";
import giftFestiveImg from "../assets/images/gifts/festive/desktop.jpg";

import "../styles/components/ecommerce-drawers.css";
import "../styles/components/navbar.css";
import "../styles/templates/trichy-gold-home-page.css";

import { AlternatingSplitGallery } from "./AlternatingSplitGallery";
import { BannerCard } from "./BannerCard";
import { TrichyGold } from "./brands/TrichyGold";
import { Button } from "./Button";
import { Footer } from "./Footer";
import { NavMenu, type NavMenuConfig } from "./NavMenu";

// ==========================================
// Static content model for the home page.
// (Real imagery is swapped in later using the shared dimension spec —
//  see docs/specs/trichy-gold-home-page.md and the Image Spec Sheet story.)
// ==========================================

// Primary navigation. Items with a `navMenu` reveal a shared mega-menu
// (the same NavMenu component used on the Trichy Gold landing page).
interface HomeNavItem {
  label: string;
  navMenu?: NavMenuConfig;
}

const navItems: HomeNavItem[] = [
  {
    label: "All Jewellery",
    navMenu: {
      tabGroups: [
        {
          label: "By Category",
          cards: [
            {
              title: "Rings",
              subtitle: "Bands, solitaires & cocktail rings",
              image: collectionRingsImg,
              link: "#",
            },
            {
              title: "Earrings",
              subtitle: "Studs, jhumkas & drops",
              image: collectionEarringsImg,
              link: "#",
            },
            {
              title: "Necklaces & Chains",
              subtitle: "Chokers, harams & daily chains",
              image: collectionChainsImg,
              link: "#",
            },
            {
              title: "Bangles & Bracelets",
              subtitle: "Kada, bangles & cuffs",
              image: collectionBanglesImg,
              link: "#",
            },
          ],
        },
        {
          label: "Bestsellers",
          cards: [
            {
              title: "Bloom Drop Earrings",
              subtitle: "Floral gold clusters",
              image: bloomDropEarringsImg,
              link: "#",
            },
            {
              title: "Serenity Bangle",
              subtitle: "Mesh overlay gold",
              image: serenityBangleImg,
              link: "#",
            },
            {
              title: "Aura Diamond Pendant",
              subtitle: "Pear-cut solitaire",
              image: auraDiamondPendantImg,
              link: "#",
            },
          ],
        },
      ],
      gridItems: [
        { title: "New Arrivals", icon: <Gem size={16} />, link: "#" },
        { title: "Best Sellers", icon: <Gem size={16} />, link: "#" },
        { title: "Daily Wear", icon: <Gem size={16} />, link: "#" },
        { title: "Bridal Edit", icon: <Gem size={16} />, link: "#" },
        { title: "Under ₹25,000", icon: <Gem size={16} />, link: "#" },
        { title: "Gifting", icon: <Gem size={16} />, link: "#" },
      ],
      cta: { title: "Explore the full jewellery house", buttonText: "Shop All", link: "#" },
    },
  },
  {
    label: "Gold",
    navMenu: {
      cards: [
        {
          title: "22K Gold Jewellery",
          subtitle: "BIS hallmarked classics",
          image: collectionBanglesImg,
          link: "#",
        },
        {
          title: "Antique Gold",
          subtitle: "Temple & heritage finishes",
          image: collectionPendantsImg,
          link: "#",
        },
        {
          title: "Lightweight Gold",
          subtitle: "Feather-light everyday pieces",
          image: collectionChainsImg,
          link: "#",
        },
      ],
      gridItems: [
        { title: "Gold Coins", icon: <Gem size={16} />, link: "#" },
        { title: "Gold Chains", icon: <Gem size={16} />, link: "#" },
        { title: "Gold Bangles", icon: <Gem size={16} />, link: "#" },
        { title: "Gold Rate Today", icon: <Gem size={16} />, link: "#" },
      ],
      cta: { title: "Invest in timeless 22K gold", buttonText: "Shop Gold", link: "#" },
    },
  },
  {
    label: "Diamond",
    navMenu: {
      cards: [
        {
          title: "Solitaire Rings",
          subtitle: "Certified brilliant cut",
          image: auraDiamondPendantImg,
          link: "#",
        },
        {
          title: "Diamond Pendants",
          subtitle: "Everyday luxury drops",
          image: collectionPendantsImg,
          link: "#",
        },
        {
          title: "Bridal Diamond Sets",
          subtitle: "Statement collar necklaces",
          image: empressRingImg,
          link: "#",
        },
      ],
      gridItems: [
        { title: "Engagement Rings", icon: <Gem size={16} />, link: "#" },
        { title: "Diamond Earrings", icon: <Gem size={16} />, link: "#" },
        { title: "Tennis Bracelets", icon: <Gem size={16} />, link: "#" },
        { title: "Certified Diamonds", icon: <Gem size={16} />, link: "#" },
      ],
      cta: { title: "Discover the Diamond Room", buttonText: "View Diamonds", link: "#" },
    },
  },
  {
    label: "Earrings",
    navMenu: {
      cards: [
        {
          title: "Temple Jhumkas",
          subtitle: "Traditional gold jhumkas",
          image: collectionEarringsImg,
          link: "#",
        },
        {
          title: "Bloom Drop Earrings",
          subtitle: "Floral gold clusters",
          image: bloomDropEarringsImg,
          link: "#",
        },
        {
          title: "Daily Studs",
          subtitle: "Lightweight everyday studs",
          image: collectionStudsImg,
          link: "#",
        },
      ],
      gridItems: [
        { title: "Jhumkas", icon: <Gem size={16} />, link: "#" },
        { title: "Studs", icon: <Gem size={16} />, link: "#" },
        { title: "Drops & Danglers", icon: <Gem size={16} />, link: "#" },
        { title: "Hoops", icon: <Gem size={16} />, link: "#" },
      ],
      cta: { title: "Frame every look", buttonText: "Shop Earrings", link: "#" },
    },
  },
  {
    label: "Rings",
    navMenu: {
      cards: [
        {
          title: "The Empress Ring",
          subtitle: "Heritage gold solitaire",
          image: empressRingImg,
          link: "#",
        },
        {
          title: "Casual Gold Rings",
          subtitle: "Sleek stackable bands",
          image: collectionRingsImg,
          link: "#",
        },
        {
          title: "Diamond Bands",
          subtitle: "Pavé eternity styles",
          image: auraDiamondPendantImg,
          link: "#",
        },
      ],
      gridItems: [
        { title: "Engagement", icon: <Gem size={16} />, link: "#" },
        { title: "Cocktail Rings", icon: <Gem size={16} />, link: "#" },
        { title: "Couple Bands", icon: <Gem size={16} />, link: "#" },
        { title: "Everyday Rings", icon: <Gem size={16} />, link: "#" },
      ],
      cta: { title: "Find your perfect fit", buttonText: "Shop Rings", link: "#" },
    },
  },
  { label: "Bracelets" },
  { label: "Gold Coins" },
  {
    label: "Gifts",
    navMenu: {
      cards: [
        {
          title: "Birthday Sparkles",
          subtitle: "The gift of joy",
          image: bloomDropEarringsImg,
          link: "#",
        },
        {
          title: "Anniversary Gold",
          subtitle: "Celebrate the milestones",
          image: auraDiamondPendantImg,
          link: "#",
        },
        {
          title: "Festive Treasures",
          subtitle: "Auspicious gifting picks",
          image: teluguBottuThaliImg,
          link: "#",
        },
      ],
      gridItems: [
        { title: "Gift Cards", icon: <Gem size={16} />, link: "#" },
        { title: "Under ₹10,000", icon: <Gem size={16} />, link: "#" },
        { title: "Baby & Birth", icon: <Gem size={16} />, link: "#" },
        { title: "Corporate Gifts", icon: <Gem size={16} />, link: "#" },
      ],
      cta: { title: "Gift something timeless", buttonText: "Browse Gifts", link: "#" },
    },
  },
  { label: "Purchase Plan" },
];

const categories = [
  { label: "Rings", img: collectionRingsImg },
  { label: "Earrings", img: collectionEarringsImg },
  { label: "Necklaces", img: collectionChainsImg },
  { label: "Bangles", img: collectionBanglesImg },
  { label: "Chains", img: collectionStudsImg },
  { label: "Mangalsutra", img: collectionPendantsImg },
];

// Two interchangeable image sets so the page can render either with the
// client's generated artwork or the original placeholder assets.
export type TrichyGoldImageSet = "generated" | "placeholder";

const homeImageSets: Record<
  TrichyGoldImageSet,
  {
    hero: string;
    signature: string;
    bangles: string;
    earrings: string;
    rings: string;
    turkish: string;
    heritage: string;
    kerala: string;
    kolkata: string;
    personaWomen: string;
    personaMen: string;
    personaKids: string;
  }
> = {
  generated: {
    hero: heroGenImg,
    signature: signatureEditImg,
    bangles: stunningBanglesImg,
    earrings: stunningEarringsImg,
    rings: sleekRingsImg,
    turkish: turkishCollectionImg,
    heritage: heritageCollectionImg,
    kerala: keralaCollectionImg,
    kolkata: kolkataCollectionImg,
    personaWomen: personaWomenImg,
    personaMen: personaMenImg,
    personaKids: personaKidsImg,
  },
  placeholder: {
    hero: heroMainImg,
    signature: heroCarousel2Img,
    bangles: serenityBangleImg,
    earrings: bloomDropEarringsImg,
    rings: starlightRingImg,
    turkish: dailyWearCollectionImg,
    heritage: giftCollectionImg,
    kerala: keralaElaMinnumaniImg,
    kolkata: modernMangalsutraImg,
    personaWomen: tamilChokerImg,
    personaMen: empressRingImg,
    personaKids: auraDiamondPendantImg,
  },
};

const buildCollections = (
  imgs: (typeof homeImageSets)[TrichyGoldImageSet],
): {
  title: string;
  description: string;
  img: string;
  variant: "tall" | "wide" | "small";
  imgStyle?: React.CSSProperties;
}[] => [
  {
    title: "Kolkata Collection",
    description: "Handcrafted beauty, reborn in nature.",
    img: imgs.kolkata,
    variant: "tall" as const,
  },
  {
    title: "Turkish Collection",
    description: "A blend of tradition and elegance.",
    img: imgs.turkish,
    variant: "wide" as const,
    // 5:4 image in a 21:8 container — shift the crop down to the centered
    // floral choker + earrings instead of the top background band.
    imgStyle: { objectPosition: "center 52%" },
  },
  {
    title: "Kerala Collection",
    description: "Rooted in golden tradition.",
    img: imgs.kerala,
    variant: "small" as const,
  },
  {
    title: "Heritage Collection",
    description: "Timeless designs, priceless legacy.",
    img: imgs.heritage,
    variant: "small" as const,
  },
];

const buildPersonas = (imgs: (typeof homeImageSets)[TrichyGoldImageSet]) => [
  { label: "Womens", img: imgs.personaWomen },
  { label: "Mens", img: imgs.personaMen },
  { label: "Kids", img: imgs.personaKids },
];

// Single-row alternating split gallery for the Wedding story (reused from the
// other Trichy Gold home page's Sacred Thali layout).
const weddingCollections = [
  {
    id: "wedding",
    title: "Wedding. Your Story. Your Design.",
    description:
      "Celebrate your special moments with complete bridal jewellery crafted just for you. From choker to haram, designed around your traditions.",
    bannerImage: weddingBannerImg,
    products: [
      {
        title: "Bridal Temple Choker",
        subtitle: "22KT Gold, Temple Style",
        price: "₹1,45,000",
        imageUrl: weddingTempleNecklaceImg,
        badgeText: "Bridal",
      },
      {
        title: "Heritage Layered Haram",
        subtitle: "22KT Gold, Multi-layer",
        price: "₹2,80,000",
        imageUrl: weddingKeralaMinnuImg,
      },
      {
        title: "Mangalyam Thali",
        subtitle: "22KT Gold, Handcrafted",
        price: "₹98,000",
        imageUrl: weddingTeluguThaliImg,
      },
    ],
  },
];

const trioBanners: {
  title: string;
  subtitle: string;
  img: string;
  imgStyle?: React.CSSProperties;
}[] = [
  {
    title: "Everyday Essential",
    subtitle: "Timeless pieces for your everyday shine.",
    img: everydayEssentialBannerImg,
    // Pendant subject sits on the right of the frame — shift the crop so it stays centered
    imgStyle: { objectPosition: "right center" },
  },
  {
    title: "Everyday Light Luxury",
    subtitle: "Feather light for every day.",
    img: everydayLightBannerImg,
    // Pendant sits on the right of the frame — keep it sided within the slot
    imgStyle: { objectPosition: "right center" },
  },
  {
    title: "Statement Styles",
    subtitle: "Bold designs that define you.",
    img: statementStylesBannerImg,
    imgStyle: { objectPosition: "right center" },
  },
];

const giftItems = [
  {
    title: "Birthday Sparkles",
    subtitle: "The gift of joy, wrapped with love.",
    img: giftBirthdayImg,
  },
  { title: "Anniversary Gold", subtitle: "Celebrate the milestones.", img: giftAnniversaryImg },
  { title: "Corporate Gifting", subtitle: "A refined gesture for every occasion.", img: giftCorporateImg },
  { title: "Festive Treasures", subtitle: "Auspicious gifting picks.", img: giftFestiveImg },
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
  /** Optional override of the image crop focal point (e.g. to center an off-center subject) */
  imgStyle?: React.CSSProperties;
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
  imgStyle,
  overlay = "bottom",
  bodyAlign = "bottom",
  radius = "default",
  children,
}) => (
  <a
    href="#"
    className={`tg-home-tile${radius === "sm" ? " tg-home-tile--radius-sm" : ""}${className ? ` ${className}` : ""}`}
  >
    <img src={img} alt={alt} className="tg-home-tile-img" loading="lazy" style={imgStyle} />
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

export const TrichyGoldHomePage: React.FC<{ imageSet?: TrichyGoldImageSet }> = ({
  imageSet = "generated",
}) => {
  const images = homeImageSets[imageSet];
  const collections = buildCollections(images);
  const personas = buildPersonas(images);

  const [activeMenuIndex, setActiveMenuIndex] = React.useState<number | null>(null);
  const [activeMobileTab, setActiveMobileTab] = React.useState(0);
  const closeTimeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  const hasHover = () =>
    typeof window !== "undefined" && window.matchMedia("(hover: hover)").matches;

  const handleMenuEnter = (index: number) => {
    if (!hasHover()) return;
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    setActiveMenuIndex(index);
  };

  const handleMenuLeave = () => {
    if (!hasHover()) return;
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    closeTimeoutRef.current = setTimeout(() => setActiveMenuIndex(null), 150);
  };

  const handleNavLinkClick = (e: React.MouseEvent, index: number, hasMenu: boolean) => {
    if (!hasMenu) return;
    e.preventDefault();
    e.stopPropagation();
    setActiveMenuIndex(prev => (prev === index ? null : index));
  };

  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!target.closest(".tg-home-nav")) setActiveMenuIndex(null);
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const scrollToSelector = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const mobileNavItems = [
    {
      label: "Home",
      icon: <Home size={20} />,
      onClick: () => window.scrollTo({ top: 0, behavior: "smooth" }),
    },
    {
      label: "Search",
      icon: <Search size={20} />,
      onClick: () => {
        const input = document.querySelector<HTMLInputElement>(".tg-home-search input");
        if (input) input.focus();
      },
    },
    {
      label: "Shop",
      icon: <Gem size={20} />,
      onClick: () => scrollToSelector(".tg-home-categories"),
    },
    {
      label: "Gifts",
      icon: <Heart size={20} />,
      onClick: () => scrollToSelector(".tg-home-gift-grid"),
    },
    {
      label: "Cart",
      icon: <ShoppingBag size={20} />,
      onClick: () => window.scrollTo({ top: 0, behavior: "smooth" }),
    },
  ];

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

      {/* 2 + 3. Sticky top bar: header stacked over the primary category nav */}
      <div className="tg-home-topbar">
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

        {/* Primary category nav with shared mega-menus */}
        <nav className="tg-home-nav" aria-label="Primary">
          <ul className="tg-home-nav-list">
            {navItems.map((item, index) => (
              <li
                key={item.label}
                className="tg-home-nav-item"
                onMouseEnter={() => handleMenuEnter(index)}
                onMouseLeave={handleMenuLeave}
              >
                <a
                  href="#"
                  className={`tg-home-nav-link${item.navMenu ? " tg-home-nav-link--has-menu" : ""}${
                    activeMenuIndex === index ? " tg-home-nav-link--active" : ""
                  }`}
                  aria-haspopup={item.navMenu ? "true" : undefined}
                  aria-expanded={item.navMenu ? activeMenuIndex === index : undefined}
                  onClick={e => handleNavLinkClick(e, index, !!item.navMenu)}
                >
                  {item.label}
                  {item.navMenu && (
                    <ChevronDown size={14} className="tg-home-nav-caret" aria-hidden="true" />
                  )}
                </a>
                {item.navMenu && (
                  <NavMenu config={item.navMenu} isOpen={activeMenuIndex === index} />
                )}
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* 4. Hero */}
      <section className="tg-home-hero">
        <div className="tg-home-hero-media">
          <img src={images.hero} alt="Model wearing gold jewellery" className="tg-home-hero-img" />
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
              img={images.signature}
              alt="Signature look of the season"
              className="tg-home-feature-portrait"
              overlay="side"
              bodyAlign="bottom"
            >
              <h3 className="tg-home-tile-title">The Signature Edit</h3>
            </Tile>
            <Tile
              img={images.bangles}
              alt="Stunning bangles"
              className="tg-home-feature-wide"
              bodyAlign="center"
            >
              <h3 className="tg-home-tile-title">Stunning Bangles</h3>
            </Tile>
            <Tile
              img={images.earrings}
              alt="Stunning earrings"
              className="tg-home-feature-small"
            >
              <h3 className="tg-home-tile-title tg-home-tile-title--sm">Stunning Earrings</h3>
            </Tile>
            <Tile img={images.rings} alt="Sleek rings" className="tg-home-feature-small">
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
                imgStyle={col.imgStyle}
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
            className="tg-home-bespoke-banner"
            title="Bespoke Jewellery & Name Pendants"
            description="Create your dream piece from scratch. Choose your script (Tamil, Arabic, English, Hindi, Malayalam), gold purity (18K/22K/24K), and stone settings. Starting from ₹24,999 with free design consultation."
            imageUrl={bespokeBannerImg}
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
              <Tile
                key={banner.title}
                img={banner.img}
                alt={banner.title}
                imgStyle={banner.imgStyle}
                overlay="side"
              >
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

            <div className="tg-home-panel tg-home-panel--invest">
              <picture>
                <source media="(max-width: 768px)" srcSet={investBgMobileImg} />
                <img
                  src={investBgDesktopImg}
                  alt=""
                  aria-hidden="true"
                  className="tg-home-panel-bg"
                  loading="lazy"
                />
              </picture>
              <span className="tg-home-panel-overlay" aria-hidden="true" />
              <div className="tg-home-panel-inner">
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
                  <div className="tg-home-phone">
                    <img
                      src={investAppMockupImg}
                      alt="Trichy Gold gold-savings app preview"
                      loading="lazy"
                    />
                  </div>
                </div>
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

      {/* Mobile bottom navigation (shared style with the landing page) */}
      <div className="aurora-mobile-bottom-nav">
        <div className="aurora-mobile-bottom-nav-container">
          {mobileNavItems.map((item, idx) => (
            <button
              key={item.label}
              type="button"
              className={`aurora-mobile-bottom-nav-item${activeMobileTab === idx ? " active" : ""}`}
              onClick={() => {
                setActiveMobileTab(idx);
                item.onClick();
              }}
            >
              <div className="aurora-mobile-bottom-nav-icon-wrapper">{item.icon}</div>
              <span className="aurora-mobile-bottom-nav-label">{item.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TrichyGoldHomePage;
