import React, { useState } from "react";
import "../styles/components/nav-menu.css";
import { ProductCard } from "./ProductCard";

export interface NavMenuCard {
  title: string;
  subtitle: string;
  image?: string;
  link: string;
}

export interface NavMenuGridItem {
  title: string;
  icon?: React.ReactNode;
  link: string;
}

export interface NavMenuCTA {
  title: string;
  buttonText: string;
  link: string;
}

export interface NavMenuTabGroup {
  label: string;
  cards: NavMenuCard[];
}

export interface NavMenuConfig {
  tabGroups?: NavMenuTabGroup[];
  cards?: NavMenuCard[]; // Fallback if no tabs
  gridItems?: NavMenuGridItem[];
  cta?: NavMenuCTA;
}

export interface NavMenuProps {
  isOpen: boolean;
  config: NavMenuConfig;
}

export const NavMenu: React.FC<NavMenuProps> = ({ isOpen, config }) => {
  const [activeTabIndex, setActiveTabIndex] = useState(0);

  const currentCards =
    config.tabGroups && config.tabGroups.length > 0
      ? config.tabGroups[activeTabIndex].cards
      : config.cards || [];

  return (
    <div className={`aurora-nav-menu ${isOpen ? "aurora-nav-menu--open" : ""}`}>
      {/* Left Panel: Tabs & Cards */}
      <div className="aurora-nav-menu-left">
        {config.tabGroups && config.tabGroups.length > 0 && (
          <div className="aurora-nav-menu-tabs">
            {config.tabGroups.map((tab, idx) => (
              <button
                key={idx}
                type="button"
                className={`aurora-nav-menu-tab ${idx === activeTabIndex ? "aurora-nav-menu-tab--active" : ""}`}
                onClick={() => setActiveTabIndex(idx)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        )}

        <div className="aurora-nav-menu-cards">
          {currentCards.map((card, idx) => (
            <div key={idx} style={{ position: "relative" }}>
              <ProductCard
                className="aurora-nav-menu-product"
                title={card.title}
                subtitle={card.subtitle}
                imageUrl={card.image}
                href={card.link}
                price=""
                layout="horizontal"
                imagePosition="left"
              />
              <div className="aurora-nav-menu-product-arrow">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right Panel: Grid & CTA */}
      <div className="aurora-nav-menu-right">
        {config.gridItems && config.gridItems.length > 0 && (
          <div className="aurora-nav-menu-grid">
            {config.gridItems.map((item, idx) => (
              <a key={idx} href={item.link} className="aurora-nav-menu-grid-item">
                {item.icon && <div className="aurora-nav-menu-grid-icon">{item.icon}</div>}
                <span className="aurora-nav-menu-grid-title">{item.title}</span>
              </a>
            ))}
          </div>
        )}

        {config.cta && (
          <div className="aurora-nav-menu-cta">
            <h3 className="aurora-nav-menu-cta-title">{config.cta.title}</h3>
            <a href={config.cta.link} className="aurora-nav-menu-cta-btn">
              {config.cta.buttonText}
            </a>
          </div>
        )}
      </div>
    </div>
  );
};
