import {
  ArrowRight,
  Facebook,
  Gem,
  Gift,
  Heart,
  Instagram,
  MessageCircle,
  Search,
  ShoppingBag,
  X,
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
import starlightEternityRingImg from "../stories/assets/starlight_eternity_ring.png";
import tamilChokerImg from "../stories/assets/tamil_choker.png";
import tamilMangalyamThaliImg from "../stories/assets/tamil_mangalyam_thali.png";
import teluguBottuThaliImg from "../stories/assets/telugu_bottu_thali.png";
import empressRingImg from "../stories/assets/the_empress_ring.png";
import vanguardChronoWatchImg from "../stories/assets/vanguard_chrono_watch.png";

import "../styles/components/ecommerce-drawers.css";
import "../styles/templates/trichy-gold-landing-page.css";

import { AlternatingSplitGallery } from "./AlternatingSplitGallery";
import { BannerCard } from "./BannerCard";
import { TrichyGold } from "./brands/TrichyGold";
import { Button } from "./Button";
import { CardGallery } from "./CardGallery";
import { ImageCarousel } from "./Carousel";
import { CartDrawer } from "./CartDrawer";
import { CenterBannerGallery } from "./CenterBannerGallery";
import { CollectionCard } from "./CollectionCard";
import { CustomInquiryDrawer } from "./CustomInquiryDrawer";
import { Footer } from "./Footer";
import { Label } from "./Label";
import { NavBar } from "./NavBar";
import { QuickViewModal } from "./QuickViewModal";
import { TimelineGallery } from "./TimelineGallery";
import { WishlistDrawer } from "./WishlistDrawer";

// Helper to parse price string to number
const parsePrice = (priceStr: string) => {
  return parseFloat(priceStr.replace(/[^0-9.]/g, "")) || 0;
};

// ==========================================
// MOCK DATA BASED ON BUSINESS_REQ.TXT
// ==========================================

const heroImages = [
  { src: heroMainImg, alt: "Luxury Gold Jewellery" },
  { src: heroCarousel2Img, alt: "Diamond Collection" },
];

const featuredProducts = [
  {
    title: "The Empress Ring",
    subtitle: "Heritage Gold, 1.5ct Solitaire",
    price: "$4,500",
    imageUrl: empressRingImg,
    badgeText: "Bridal",
  },
  {
    title: "Bloom Drop Earrings",
    subtitle: "Heritage Gold, Floral Clusters",
    price: "$3,200",
    imageUrl: bloomDropEarringsImg,
  },
  {
    title: "Serenity Bangle",
    subtitle: "Heritage Gold, Mesh Overlay",
    price: "$2,800",
    imageUrl: serenityBangleImg,
  },
  {
    title: "Aura Diamond Pendant",
    subtitle: "Solitaire, Pear-cut Diamond",
    price: "$5,100",
    imageUrl: auraDiamondPendantImg,
    badgeText: "New",
  },
  {
    title: "Starlight Eternity Ring",
    subtitle: "Solitaire, Pave Diamond Band",
    price: "$6,200",
    imageUrl: starlightEternityRingImg,
  },
  {
    title: "Vanguard Chrono Ring",
    subtitle: "Italian Modern Ring Accents",
    price: "$2,900",
    imageUrl: vanguardChronoWatchImg,
  },
  {
    title: "Royal Ruby Necklace",
    subtitle: "Heritage Gold, Antique Finish",
    price: "$7,500",
    imageUrl: collectionPendantsImg,
    badgeText: "Bestseller",
  },
];

const styleCollections = [
  { title: "Temple Jewellery", imageUrl: collectionRingsImg },
  { title: "Turkish Jewellery", imageUrl: collectionEarringsImg },
  { title: "Bridal Jewellery", imageUrl: empressRingImg },
  { title: "Kerala Designs", imageUrl: collectionBanglesImg },
  { title: "Antique Jewellery", imageUrl: collectionPendantsImg },
  { title: "Rajkot Designs", imageUrl: collectionChainsImg },
  { title: "Calcutta Designs", imageUrl: collectionStudsImg },
  { title: "Korala Jewellery", imageUrl: collectionChainsImg },
];

const thaliCollections = [
  {
    id: "tamil-thali",
    title: "Tamil Mangalyam & Thali",
    description:
      "Traditional Tamil custom thali structures (Amman motifs, Pillaiyar custom sizes) handcrafted according to family traditions.",
    bannerImage: tamilMangalyamThaliImg,
    products: [
      {
        title: "Traditional Tamil Choker",
        subtitle: "22KT Gold, Temple Style",
        price: "$1,450",
        imageUrl: tamilChokerImg,
        badgeText: "Tamil Custom",
      },
      {
        title: "Dual-Motif Amman Thali",
        subtitle: "22KT Gold, Auspicious Accents",
        price: "$1,800",
        imageUrl: collectionStudsImg,
      },
      {
        title: "Heritage Pillaiyar Mangalyam",
        subtitle: "22KT Gold, Heavy Inset",
        price: "$2,100",
        imageUrl: collectionRingsImg,
      },
    ],
  },
  {
    id: "kerala-thali",
    title: "Kerala Ela & Minnumani",
    description:
      "Beautiful Kerala leaf-like Elathali designs and Christian Minnumani motifs, customizable in weight and chain layouts.",
    bannerImage: keralaElaMinnumaniImg,
    products: [
      {
        title: "Kerala Elathali Pendant",
        subtitle: "22KT Gold, Traditional Leaf",
        price: "$1,200",
        imageUrl: collectionChainsImg,
        badgeText: "Kerala Custom",
      },
      {
        title: "Traditional Minnumani Elathali",
        subtitle: "22KT Gold, Fine Engraving",
        price: "$1,600",
        imageUrl: collectionEarringsImg,
      },
      {
        title: "Royal Kerala Leaf Haram",
        subtitle: "22KT Gold, Multi-layer Chain",
        price: "$3,400",
        imageUrl: collectionBanglesImg,
      },
    ],
  },
  {
    id: "telugu-thali",
    title: "Telugu Bottu Collections",
    description:
      "Double-disc Telugu Bottu custom layouts and coral-embedded Thali accessories crafted to strict regional guidelines.",
    bannerImage: teluguBottuThaliImg,
    products: [
      {
        title: "Telugu Bottu Choker Set",
        subtitle: "22KT Gold, Pave Accents",
        price: "$1,900",
        imageUrl: tamilChokerImg,
        badgeText: "Telugu Custom",
      },
      {
        title: "Dual Bottu Gold Haram",
        subtitle: "22KT Gold, Coral Beads",
        price: "$2,800",
        imageUrl: collectionRingsImg,
      },
      {
        title: "Classic Coral Telugu Thali",
        subtitle: "22KT Gold, Filigree Frame",
        price: "$1,550",
        imageUrl: collectionPendantsImg,
      },
    ],
  },
  {
    id: "custom-thali",
    title: "Bespoke & Fusion Mangalyam",
    description:
      "Modernized fusion layouts blending traditional motifs with white gold details or weight-locked budget customizations.",
    bannerImage: modernMangalsutraImg,
    products: [
      {
        title: "Custom Fusion Mangalyam",
        subtitle: "22KT Gold & Platinum Mix",
        price: "$2,400",
        imageUrl: collectionRingsImg,
        badgeText: "Bespoke",
      },
      {
        title: "Bespoke Diamond Thali",
        subtitle: "18KT White Gold, Solitaires",
        price: "$4,200",
        imageUrl: auraDiamondPendantImg,
        badgeText: "Solitaire",
      },
      {
        title: "Weight-Locked Wedding Thali",
        subtitle: "22KT Gold, Budget Crafted",
        price: "$3,100",
        imageUrl: serenityBangleImg,
      },
    ],
  },
];

export const TrichyGoldLandingPage = () => {
  // E-Commerce States
  const [cart, setCart] = React.useState<
    Array<{ product: (typeof featuredProducts)[0]; quantity: number }>
  >([]);
  const [wishlist, setWishlist] = React.useState<Array<(typeof featuredProducts)[0]>>([]);
  const [isCartOpen, setIsCartOpen] = React.useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = React.useState(false);
  const [activeQuickView, setActiveQuickView] = React.useState<(typeof featuredProducts)[0] | null>(
    null
  );
  const [isCustomInquiryOpen, setIsCustomInquiryOpen] = React.useState(false);
  const [isWhatsAppVisible, setIsWhatsAppVisible] = React.useState(true);

  // Body scroll lock effect
  React.useEffect(() => {
    if (isCartOpen || isWishlistOpen || activeQuickView || isCustomInquiryOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isCartOpen, isWishlistOpen, activeQuickView, isCustomInquiryOpen]);

  // Cart Handlers
  const addToCart = (product: (typeof featuredProducts)[0]) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.title === product.title);
      if (existing) {
        return prev.map(item =>
          item.product.title === product.title ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (title: string) => {
    setCart(prev => prev.filter(item => item.product.title !== title));
  };

  const updateQuantity = (title: string, amount: number) => {
    setCart(prev =>
      prev.map(item =>
        item.product.title === title
          ? { ...item, quantity: Math.max(1, item.quantity + amount) }
          : item
      )
    );
  };

  // Wishlist Handlers
  const toggleWishlist = (product: (typeof featuredProducts)[0]) => {
    setWishlist(prev => {
      const exists = prev.some(item => item.title === product.title);
      if (exists) {
        return prev.filter(item => item.title !== product.title);
      }
      return [...prev, product];
    });
  };

  const moveWishlistToCart = (product: (typeof featuredProducts)[0]) => {
    setWishlist(prev => prev.filter(item => item.title !== product.title));
    addToCart(product);
  };

  // Custom Navigation Config satisfying all Business Requirements & Naming recommendations
  const navItems = React.useMemo(() => {
    return [
      {
        label: "Heritage Gold",
        href: "#",
        navMenu: {
          tabGroups: [
            {
              label: "Curated Artistry",
              cards: [
                {
                  title: "Temple Jewellery",
                  subtitle: "Divine traditional craftsmanship",
                  link: "#",
                },
                { title: "Turkish Jewellery", subtitle: "Intricate modern gold fusion", link: "#" },
                {
                  title: "Bridal Jewellery",
                  subtitle: "Imperial South Indian bridal sets",
                  link: "#",
                },
                {
                  title: "Antique Jewellery",
                  subtitle: "Rustic historic heirloom look",
                  link: "#",
                },
              ],
            },
            {
              label: "Gold Masterpieces",
              cards: [
                {
                  title: "Bangles & Bracelets",
                  subtitle: "Solid and studded wristwear",
                  link: "#",
                },
                {
                  title: "Necklaces & Harams",
                  subtitle: "Grand chokers and long chains",
                  link: "#",
                },
                {
                  title: "Earrings & Jhumkas",
                  subtitle: "Drop studs and traditional temple jhumkas",
                  link: "#",
                },
                {
                  title: "Rings & Pendants",
                  subtitle: "Bespoke signets and statement pieces",
                  link: "#",
                },
              ],
            },
          ],
          gridItems: [
            { title: "Kerala Designs", icon: <Gem size={16} />, link: "#" },
            { title: "Rajkot Designs", icon: <Gem size={16} />, link: "#" },
            { title: "Calcutta Designs", icon: <Gem size={16} />, link: "#" },
            { title: "Anklets & Waist Belts", icon: <Gem size={16} />, link: "#" },
            { title: "Festive Wear Gold", icon: <Gem size={16} />, link: "#" },
            { title: "Daily Wear Collections", icon: <Gem size={16} />, link: "#" },
          ],
          cta: {
            title: "Explore Heritage Gold Masterpieces",
            buttonText: "Shop Collection",
            link: "#",
          },
        },
      },
      {
        label: "Italian Modern",
        href: "#",
        navMenu: {
          tabGroups: [
            {
              label: "Modernist Silhouettes",
              cards: [
                { title: "Minimal Chains", subtitle: "Sleek daily Italian links", link: "#" },
                { title: "Lightweight Necklaces", subtitle: "Delicate luxury style", link: "#" },
              ],
            },
            {
              label: "Daily Luxury",
              cards: [
                {
                  title: "Office Wear Jewellery",
                  subtitle: "Understated professional luxury",
                  link: "#",
                },
                { title: "Contemporary Rings", subtitle: "Sleek stackable designs", link: "#" },
              ],
            },
          ],
          gridItems: [
            { title: "Modern Earrings", icon: <Gem size={16} />, link: "#" },
            { title: "Chic Bracelets", icon: <Gem size={16} />, link: "#" },
            { title: "Italian Chokers", icon: <Gem size={16} />, link: "#" },
          ],
          cta: { title: "Discover Italian Modernity", buttonText: "View Italian Chic", link: "#" },
        },
      },
      {
        label: "Diamonds",
        href: "#",
        navMenu: {
          tabGroups: [
            {
              label: "Polki & Heritage",
              cards: [
                { title: "Uncut Bridal Sets", subtitle: "Imperial heritage uncut sets", link: "#" },
                {
                  title: "Statement Necklaces",
                  subtitle: "Royal polki collar necklaces",
                  link: "#",
                },
                {
                  title: "Polki Bangles",
                  subtitle: "Traditional uncut diamond bangles",
                  link: "#",
                },
              ],
            },
            {
              label: "Solitaires & Fine Diamonds",
              cards: [
                { title: "Solitaire Rings", subtitle: "Certified brilliant cut rings", link: "#" },
                {
                  title: "Tennis Bracelets",
                  subtitle: "Premium white diamond wristwear",
                  link: "#",
                },
                { title: "Diamond Pendants", subtitle: "Elegant daily luxury drops", link: "#" },
              ],
            },
          ],
          gridItems: [
            { title: "Diamond Earrings", icon: <Gem size={16} />, link: "#" },
            { title: "Engagement Bands", icon: <Gem size={16} />, link: "#" },
            { title: "Heritage Bangles", icon: <Gem size={16} />, link: "#" },
          ],
          cta: { title: "Explore the Diamond Room", buttonText: "View Diamonds", link: "#" },
        },
      },
      {
        label: "Sacred Unions: Thali",
        href: "#",
        navMenu: {
          cards: [
            { title: "Tamil Thali", subtitle: "Traditional specs & customs", link: "#" },
            { title: "Kerala Thali", subtitle: "Ela & leaf design custom weight", link: "#" },
            { title: "Telugu Thali", subtitle: "Classic Bottu and custom designs", link: "#" },
            { title: "Custom Traditional", subtitle: "Bespoke configurations", link: "#" },
          ],
          gridItems: [
            { title: "Gold Purity Details", icon: <Gem size={16} />, link: "#" },
            { title: "Weight Specifications", icon: <Gem size={16} />, link: "#" },
            { title: "Regional Customs", icon: <Gem size={16} />, link: "#" },
            { title: "Chain Compatibility", icon: <Gem size={16} />, link: "#" },
          ],
          cta: {
            title: "Craft Your Custom Sacred Union",
            buttonText: "Start Customiser",
            link: "#",
          },
        },
      },
      {
        label: "Bespoke Commissions",
        href: "#",
        navMenu: {
          tabGroups: [
            {
              label: "Scripted Pendants",
              cards: [
                {
                  title: "Arabic Script Pendants",
                  subtitle: "Graceful calligraphy names",
                  link: "#",
                },
                {
                  title: "English Fonts Pendants",
                  subtitle: "Sleek monogram lettering",
                  link: "#",
                },
                {
                  title: "Tamil Script Pendants",
                  subtitle: "Regional alphabet designs",
                  link: "#",
                },
              ],
            },
            {
              label: "Atelier Designs",
              cards: [
                { title: "Custom Bridal Sets", subtitle: "Collaborate on bespoke sets", link: "#" },
                {
                  title: "Personalized Gifting",
                  subtitle: "Custom initials & weight locks",
                  link: "#",
                },
              ],
            },
          ],
          gridItems: [
            { title: "Hindi Name Pendants", icon: <Gem size={16} />, link: "#" },
            { title: "Malayalam Script", icon: <Gem size={16} />, link: "#" },
            { title: "Traditional Fusion", icon: <Gem size={16} />, link: "#" },
            { title: "Weight-Based Designs", icon: <Gem size={16} />, link: "#" },
            { title: "Budget-Based Designs", icon: <Gem size={16} />, link: "#" },
          ],
          cta: { title: "Begin Custom Consultation", buttonText: "Contact Atelier", link: "#" },
        },
      },
      {
        label: "The Gift of Gold",
        href: "#",
        navMenu: {
          cards: [
            { title: "Wedding Gifts", subtitle: "Auspicious gold coins and items", link: "#" },
            { title: "Baby & Birth", subtitle: "Delicate protective gold charms", link: "#" },
            { title: "Anniversary Gifts", subtitle: "Timeless gold eternity loops", link: "#" },
            { title: "Festive Gifts", subtitle: "Divine deity ornaments", link: "#" },
          ],
          gridItems: [
            { title: "Corporate Gifts", icon: <Gem size={16} />, link: "#" },
            { title: "Premium Return Gifts", icon: <Gem size={16} />, link: "#" },
            { title: "Premium Gift Box Box", icon: <Gem size={16} />, link: "#" },
            { title: "Personalized Message Option", icon: <Gem size={16} />, link: "#" },
          ],
          cta: { title: "Select a Timeless Gift", buttonText: "Browse Gifts", link: "#" },
        },
      },
    ];
  }, []);

  // Enriched Products mapped to open the Quick View modal on card click
  const enrichedProducts = React.useMemo(() => {
    return featuredProducts.map((p, idx) => {
      return {
        ...p,
        id: `prod-${idx}`,
        onClick: (e: React.MouseEvent) => {
          e.stopPropagation();
          e.preventDefault();
          setActiveQuickView(p);
        },
      };
    });
  }, []);

  // Timeline Nodes (Now inside component so they get active callbacks/state)
  const timelineNodes = React.useMemo(() => {
    // All three collection banners. On mobile these are cycled by the
    // tap-to-flip semicircle; on desktop each node shows its own.
    const heritageCollection = {
      title: "Royal Classics",
      description: "Timeless legacy pieces crafted in solid gold.",
      imageUrl: collectionRingsImg,
      actionButton: <Button variant="link">View Full Collection</Button>,
    };
    const italianCollection = {
      title: "Italian Silhouettes",
      description: "Sleek chains and minimalist earrings.",
      imageUrl: collectionChainsImg,
      actionButton: <Button variant="link">View Full Collection</Button>,
    };
    const diamondsCollection = {
      title: "The Polki Room",
      description: "Exceptional uncut diamond necklaces and bridal sets.",
      imageUrl: collectionPendantsImg,
      actionButton: <Button variant="link">View Full Collection</Button>,
    };
    const flipCategories = [heritageCollection, italianCollection, diamondsCollection];

    return [
      {
        id: "heritage",
        label: "Heritage Gold",
        content: (
          <div className="tg-timeline-node-wrapper">
            <CenterBannerGallery
              className="tg-center-banner-wrapper"
              title="Heritage Gold Masterpieces"
              subtitle="Imperial temple craftsmanship and regional specialities."
              collection={heritageCollection}
              flipCategories={flipCategories}
              products={enrichedProducts}
            />
          </div>
        ),
      },
      {
        id: "italian",
        label: "Italian Modern",
        content: (
          <div className="tg-timeline-node-wrapper">
            <CenterBannerGallery
              className="tg-center-banner-wrapper"
              title="Italian Modern Chic"
              subtitle="Lightweight modernist elegance for daily luxury."
              collection={italianCollection}
              flipCategories={flipCategories}
              products={enrichedProducts}
            />
          </div>
        ),
      },
      {
        id: "diamonds",
        label: "Polki & Heritage",
        content: (
          <div className="tg-timeline-node-wrapper">
            <CenterBannerGallery
              className="tg-center-banner-wrapper"
              title="Polki & Heritage Diamonds"
              subtitle="Brilliant certified solitaires and heritage raw uncut diamonds."
              collection={diamondsCollection}
              flipCategories={flipCategories}
              products={enrichedProducts}
            />
          </div>
        ),
      },
    ];
  }, [enrichedProducts]);

  const footerLinkGroups = [
    {
      title: "Collections",
      items: [
        { label: "Imperial Heritage Gold", href: "#" },
        { label: "Italian Modern Chic", href: "#" },
        { label: "Polki & Heritage Diamonds", href: "#" },
        { label: "Solitaire Rings & Bands", href: "#" },
      ],
    },
    {
      title: "Services",
      items: [
        { label: "Bespoke Commissions", href: "#" },
        { label: "Sacred Unions: Thali", href: "#" },
        { label: "Boutique Consultations", href: "#" },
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

  // Cart Calculations
  const cartSubtotal = cart.reduce(
    (sum, item) => sum + parsePrice(item.product.price) * item.quantity,
    0
  );
  const makingCharges = cartSubtotal * 0.12; // 12% making charges
  const wastageCharge = cartSubtotal * 0.025; // 2.5% wastage charge
  const estimatedTax = (cartSubtotal + makingCharges + wastageCharge) * 0.03; // 3% GST/Tax
  const cartGrandTotal = cartSubtotal + makingCharges + wastageCharge + estimatedTax;

  // Build Whatsapp Concierge checkout string
  const handleCartCheckout = () => {
    let orderDetails =
      "Hello Trichy Gold Concierge, I would like to place an order/inquiry for:\n\n";
    cart.forEach(item => {
      orderDetails += `- ${item.product.title} (Qty: ${item.quantity}) - ${item.product.price} each\n`;
    });
    orderDetails += `\nSubtotal: $${cartSubtotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}\n`;
    orderDetails += `Est. Making Charges (12%): $${makingCharges.toLocaleString(undefined, { minimumFractionDigits: 2 })}\n`;
    orderDetails += `Est. Wastage (2.5%): $${wastageCharge.toLocaleString(undefined, { minimumFractionDigits: 2 })}\n`;
    orderDetails += `GST / Tax (3%): $${estimatedTax.toLocaleString(undefined, { minimumFractionDigits: 2 })}\n`;
    orderDetails += `Grand Total: $${cartGrandTotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}\n\n`;
    orderDetails += "Please advise on store availability and rate booking. Thank you!";

    const waUrl = `https://wa.me/1234567890?text=${encodeURIComponent(orderDetails)}`;
    window.open(waUrl, "_blank");
  };

  return (
    <>
      <div className="tg-landing-page-root">
        {/* Navigation */}
        <NavBar
          items={navItems}
          actions={
            <>
              <div className="aurora-navbar-search">
                <div className="aurora-navbar-search-inner">
                  <div className="aurora-navbar-search-icon">
                    <Search size={20} />
                  </div>
                  <input
                    type="text"
                    placeholder="Search..."
                    className="aurora-navbar-search-input"
                  />
                </div>
              </div>

              <button
                type="button"
                className="tg-navbar-icon-btn relative"
                onClick={() => setIsWishlistOpen(true)}
                aria-label="Wishlist"
              >
                <Heart size={20} />
                {wishlist.length > 0 && <span className="tg-badge-count">{wishlist.length}</span>}
              </button>

              <button
                type="button"
                className="tg-navbar-icon-btn relative"
                onClick={() => setIsCartOpen(true)}
                aria-label="Shopping Cart"
              >
                <ShoppingBag size={20} />
                {cart.length > 0 && (
                  <span className="tg-badge-count">
                    {cart.reduce((sum, item) => sum + item.quantity, 0)}
                  </span>
                )}
              </button>
            </>
          }
        />

        {/* 1. Hero Banner - Luxury Visual Showcase */}
        <section className="tg-hero-section">
          <ImageCarousel images={heroImages} autoPlayInterval={6000} className="h-full w-full" />

          <div className="tg-hero-overlay">
            <h1 className="tg-hero-title">A Symphony of Brilliance and Elegance</h1>
            <p className="tg-hero-subtitle">
              Uncover our array of precious jewels and gems – Trichy Gold, where timeless allure
              meets modern design.
            </p>
            <div className="tg-hero-actions">
              <Button
                variant="primary"
                shape="rect"
                onClick={() => {
                  const element = document.querySelector(".tg-main-content-container");
                  if (element) element.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Shop Now
              </Button>
              <Button
                variant="link"
                onClick={() => {
                  const element = document.querySelector(".tg-main-content-container");
                  if (element) element.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Explore Collection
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
                  <img src={cat.img} alt={cat.title} className="tg-category-img" />
                </div>
                <span className="tg-category-label">{cat.title}</span>
              </a>
            ))}
          </div>
        </section>

        {/* 3. Interactive Collections Section (Timeline + CenterBannerGallery) */}
        <section>
          <TimelineGallery nodes={timelineNodes} mobileFlip />
        </section>

        <div className="tg-main-content-container">
          {/* 3. Style Collections (Grid) */}
          <section>
            <div className="tg-section-header">
              <Gem size={40} className="tg-section-icon" />
              <h2 className="tg-section-title">Regional Craftsmanship</h2>
              <p className="tg-section-subtitle">
                Discover artisan techniques from across South India and beyond.
              </p>
              <div className="tg-section-divider">
                <span className="tg-section-divider-ornament">◆</span>
              </div>
            </div>
            <CardGallery layout="grid" columns={{ sm: 2, md: 3, lg: 4 }} gap="xs">
              {styleCollections.map((col, idx) => (
                <CollectionCard
                  key={idx}
                  title={col.title}
                  imageUrl={col.imageUrl}
                  frameVariant="dome"
                  href="#"
                />
              ))}
            </CardGallery>
          </section>

          {/* 4. Occasion Shopping (CardGallery - Bento Layout) */}
          <section>
            <CardGallery
              layout="bento"
              gap="xs"
              title="Shop by Occasion"
              subtitle="Find the perfect piece for your special moments."
            >
              <BannerCard
                variant="hero"
                compact
                title="Bridal Perfection"
                description="Complete bridal sets with matching jewellery. Starting from $2,500."
                actionButton={
                  <Button
                    variant="link"
                    onClick={() => {
                      const p = featuredProducts[0]; // The Empress Ring
                      setActiveQuickView(p);
                    }}
                  >
                    Shop Bridal
                  </Button>
                }
                imageUrl={empressRingImg}
              />
              <BannerCard
                variant="hero"
                compact
                title="Party Wear"
                description="Statement pieces for special evenings. Starting from $850."
                actionButton={
                  <Button
                    variant="link"
                    onClick={() => {
                      const p = featuredProducts[3]; // Aura Diamond Pendant
                      setActiveQuickView(p);
                    }}
                  >
                    Shop Party
                  </Button>
                }
                imageUrl={auraDiamondPendantImg}
              />
              <BannerCard
                variant="hero"
                compact
                title="Daily Wear"
                description="Lightweight elegance for everyday. Starting from $350."
                actionButton={
                  <Button
                    variant="link"
                    onClick={() => {
                      const p = featuredProducts[2]; // Serenity Bangle
                      setActiveQuickView(p);
                    }}
                  >
                    Shop Daily
                  </Button>
                }
                imageUrl={dailyWearCollectionImg}
              />
              <BannerCard
                variant="hero"
                compact
                title="Gifting"
                description="Thoughtful treasures for loved ones. Starting from $250."
                actionButton={
                  <Button
                    variant="link"
                    onClick={() => {
                      const p = featuredProducts[4]; // Bloom Drop Earrings
                      setActiveQuickView(p);
                    }}
                  >
                    Shop Gifts
                  </Button>
                }
                imageUrl={giftCollectionImg}
              />
            </CardGallery>
          </section>

          {/* 5. Wedding Thali Specialisation */}
          <section>
            <div className="tg-section-header tg-section-header--compact">
              <Heart size={40} className="tg-section-icon" />
              <h2 className="tg-section-title">The Sacred Thali</h2>
              <p className="tg-section-subtitle">
                Handcrafted wedding thalis honoring Tamil, Kerala & Telugu traditions. Starting from
                $1,200.
              </p>
              <div className="tg-section-divider">
                <span className="tg-section-divider-ornament">◆</span>
              </div>
            </div>
            <AlternatingSplitGallery
              collections={thaliCollections}
              onProductClick={setActiveQuickView}
            />
          </section>

          {/* 6. Customisation Highlight (BannerCard) */}
          <section>
            <BannerCard
              variant="split"
              title="Bespoke Jewellery & Name Pendants"
              description="Create your dream piece from scratch. Choose your script (Tamil, Arabic, English, Hindi, Malayalam), gold purity (18K/22K/24K), and stone settings. Starting from $299 with free design consultation."
              imageUrl={bloomDropEarringsImg}
              actionButton={
                <Button variant="primary" onClick={() => setIsCustomInquiryOpen(true)}>
                  Start Customizing
                </Button>
              }
            />
          </section>

          {/* 7. Gifting Showcase */}
          <section className="tg-gift-section">
            <div className="tg-section-header tg-section-header--compact">
              <Gift size={40} className="tg-section-icon" />
              <h2 className="tg-section-title">The Gift of Gold</h2>
              <p className="tg-section-subtitle">
                Luxury gift sets with premium packaging and personalized messages.
              </p>
              <div className="tg-section-divider">
                <span className="tg-section-divider-ornament">◆</span>
              </div>
            </div>
            <CardGallery layout="gift-masonry" gap="xs">
              <CollectionCard
                title="Wedding Gifts"
                subtitle={<Label variant="price" size="sm" prefix="Starting from">$500</Label>}
                imageUrl={collectionBanglesImg}
                frameVariant="raw"
                href="#"
              />
              <CollectionCard
                title="Anniversary Gifts"
                subtitle={<Label variant="price" size="sm" prefix="Starting from">$350</Label>}
                imageUrl={collectionPendantsImg}
                frameVariant="raw"
                href="#"
              />
              <CollectionCard
                title="Baby & Birth"
                subtitle={<Label variant="price" size="sm" prefix="Starting from">$150</Label>}
                imageUrl={collectionStudsImg}
                frameVariant="raw"
                href="#"
              />
              <CollectionCard
                title="Gold Coins & Bars"
                subtitle={<Label variant="price" size="sm" prefix="Starting from">$100</Label>}
                imageUrl={collectionChainsImg}
                frameVariant="raw"
                href="#"
              />
              <CollectionCard
                title="Festive Gifts"
                subtitle={<Label variant="price" size="sm" prefix="Starting from">$200</Label>}
                imageUrl={collectionRingsImg}
                frameVariant="raw"
                href="#"
              />
              <CollectionCard
                title="Gift Vouchers"
                subtitle={<Label variant="price" size="sm" prefix="Starting from">$50</Label>}
                imageUrl={collectionEarringsImg}
                frameVariant="raw"
                href="#"
              />
            </CardGallery>
            <div className="tg-gift-cta">
              <Button variant="secondary" icon={<ArrowRight size={18} />} iconPosition="right">
                View All Gifts
              </Button>
            </div>
          </section>
        </div>

        {/* Footer */}
        <Footer
          logo={<TrichyGold width={130} height={72} />}
          brandDescription="Trichy Gold is a legacy brand crafting premium South Indian masterpieces, modern Italian gold designs, and custom name pendants for your special moments."
          linkGroups={footerLinkGroups}
          socialLinks={footerSocials}
          showNewsletter={true}
          copyrightText="© 2026 Trichy Gold. All rights reserved. Powered by Aurora."
        />

        {/* Floating WhatsApp Consultation - Redesigned to be circular and dismissible */}
        {isWhatsAppVisible && (
          <div className="tg-whatsapp-float-container">
            <button
              type="button"
              className="tg-whatsapp-dismiss"
              onClick={() => setIsWhatsAppVisible(false)}
              aria-label="Dismiss WhatsApp float"
            >
              <X size={10} strokeWidth={3} />
            </button>
            <a
              href="https://wa.me/1234567890"
              className="tg-whatsapp-circle"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Consult via WhatsApp"
            >
              <MessageCircle size={24} fill="white" stroke="none" />
            </a>
          </div>
        )}

        {/* E-COMMERCE COMPONENTS (Drawers & Modals) */}

        {/* Backdrop Overlay */}
        <div
          className={`tg-overlay ${isCartOpen || isWishlistOpen || activeQuickView || isCustomInquiryOpen ? "tg-overlay--open" : ""}`}
          onClick={() => {
            setIsCartOpen(false);
            setIsWishlistOpen(false);
            setActiveQuickView(null);
            setIsCustomInquiryOpen(false);
          }}
        />

        <CartDrawer
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          cart={cart}
          onUpdateQuantity={updateQuantity}
          onRemove={removeFromCart}
          onCheckout={handleCartCheckout}
          subtotal={cartSubtotal}
          makingCharges={makingCharges}
          wastageCharge={wastageCharge}
          estimatedTax={estimatedTax}
          grandTotal={cartGrandTotal}
        />

        <WishlistDrawer
          isOpen={isWishlistOpen}
          onClose={() => setIsWishlistOpen(false)}
          wishlist={wishlist}
          onMoveToCart={moveWishlistToCart}
          onRemove={toggleWishlist}
        />

        <QuickViewModal
          product={activeQuickView}
          onClose={() => setActiveQuickView(null)}
          onAddToCart={addToCart}
          onAddToWishlist={toggleWishlist}
          inWishlist={
            activeQuickView ? wishlist.some(i => i.title === activeQuickView.title) : false
          }
        />

        <CustomInquiryDrawer
          isOpen={isCustomInquiryOpen}
          onClose={() => setIsCustomInquiryOpen(false)}
        />
      </div>
    </>
  );
};
