import { User, ShoppingCart, Search, Home, Gem, Heart } from "lucide-react";
import React, { FC, useState, useEffect, useRef } from "react";
import { TrichyGold } from "./brands/TrichyGold";
import { Button } from "./Button";
import { NavMenu, NavMenuConfig } from "./NavMenu";

export interface NavItem {
  label: string;
  href: string;
  navMenu?: NavMenuConfig;
}

export interface NavBarProps {
  /**
   * Links to display in the navigation bar.
   */
  items?: NavItem[];
  /**
   * Action items on the right side of the NavBar.
   */
  actions?: React.ReactNode;
}

export const NavBar: FC<NavBarProps> = ({ items = [], actions }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeMenuIndex, setActiveMenuIndex] = useState<number | null>(null);
  const [activeMobileTab, setActiveMobileTab] = useState(0);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleMouseEnter = (index: number) => {
    // Only use hover on desktop devices with hover support
    if (window.matchMedia("(hover: hover)").matches) {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      setActiveMenuIndex(index);
    }
  };

  const handleMouseLeave = () => {
    if (window.matchMedia("(hover: hover)").matches) {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = setTimeout(() => {
        setActiveMenuIndex(null);
      }, 150);
    }
  };

  const handleLinkClick = (e: React.MouseEvent, index: number, hasMenu: boolean) => {
    if (hasMenu) {
      e.preventDefault();
      e.stopPropagation();
      setActiveMenuIndex(prev => (prev === index ? null : index));
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);

    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!target.closest(".aurora-navbar")) {
        setActiveMenuIndex(null);
      }
    };
    document.addEventListener("click", handleClickOutside);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);

  const mobileNavItems = [
    {
      label: "Home",
      icon: <Home size={20} />,
      onClick: () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      },
    },
    {
      label: "Search",
      icon: <Search size={20} />,
      onClick: () => {
        const searchInput = document.querySelector(".aurora-navbar-search-input") as HTMLInputElement;
        if (searchInput) {
          searchInput.focus();
        }
      },
    },
    {
      label: "Collections",
      icon: <Gem size={20} />,
      onClick: () => {
        const collectionsSection = document.querySelector(".tg-main-content-container section");
        if (collectionsSection) {
          collectionsSection.scrollIntoView({ behavior: "smooth" });
        }
      },
    },
    {
      label: "Wishlist",
      icon: <Heart size={20} />,
      onClick: () => {
        const wishlistButton = document.querySelector('[aria-label="Wishlist"]') as HTMLButtonElement;
        if (wishlistButton) {
          wishlistButton.click();
        } else {
          console.log("Wishlist clicked");
        }
      },
    },
    {
      label: "Cart",
      icon: <ShoppingCart size={20} />,
      onClick: () => {
        const cartButton = document.querySelector('[aria-label="Shopping Cart"]') as HTMLButtonElement;
        if (cartButton) {
          cartButton.click();
        }
      },
    },
  ];

  return (
    <>
      <div className="aurora-navbar-ticker">
        <span>Today's Gold Rate: 22KT Gold: $72.50/g | 18KT Gold: $59.80/g • Lock Rate Now</span>
      </div>

      <nav className={`aurora-navbar ${isScrolled ? "aurora-navbar--scrolled" : ""}`}>
        <div className="aurora-navbar-container">
          <div className="aurora-navbar-brand">
            <TrichyGold width={isScrolled ? 105 : 140} height={isScrolled ? 58 : 77} variant="full" />
          </div>

          {items.length > 0 && (
            <div className="aurora-navbar-menu">
              {items.map((item, index) => (
                <div
                  key={index}
                  className="aurora-navbar-item-wrapper"
                  onMouseEnter={() => handleMouseEnter(index)}
                  onMouseLeave={handleMouseLeave}
                >
                  <a
                    href={item.href}
                    className="aurora-navbar-link"
                    style={{ display: "inline-block" }}
                    onClick={(e) => handleLinkClick(e, index, !!item.navMenu)}
                  >
                    {item.label}
                  </a>
                  {item.navMenu && (
                    <NavMenu config={item.navMenu} isOpen={activeMenuIndex === index} />
                  )}
                </div>
              ))}
            </div>
          )}

          <div className="aurora-navbar-actions">
            {actions || (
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
                <Button
                  variant="icon"
                  shape="pill"
                  icon={<User size={20} />}
                  aria-label="User Account"
                />
                <Button
                  variant="icon"
                  shape="pill"
                  icon={<ShoppingCart size={20} />}
                  aria-label="Shopping Cart"
                />
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Mobile Bottom Navigation Bar */}
      <div className="aurora-mobile-bottom-nav">
        <div className="aurora-mobile-bottom-nav-container">
          {mobileNavItems.map((item, idx) => {
            const isActive = activeMobileTab === idx;
            return (
              <button
                key={idx}
                type="button"
                className={`aurora-mobile-bottom-nav-item ${isActive ? "active" : ""}`}
                onClick={() => {
                  if (activeMobileTab !== idx) {
                    setActiveMobileTab(idx);
                    if (item.onClick) item.onClick();
                  }
                }}
              >
                <div className="aurora-mobile-bottom-nav-icon-wrapper">
                  {item.icon}
                </div>
                <span className="aurora-mobile-bottom-nav-label">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
};

