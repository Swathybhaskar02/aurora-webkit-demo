import React, { FC, useState, useEffect } from "react";
import { Button } from "./Button";
import { TrichyGold } from "./brands/TrichyGold";
import { User, ShoppingCart, Search } from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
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

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`aurora-navbar ${isScrolled ? "aurora-navbar--scrolled" : ""}`}>
      <div className="aurora-navbar-container">
        <div className="aurora-navbar-brand">
          <TrichyGold 
            width={isScrolled ? 105 : 140} 
            height={isScrolled ? 58 : 77} 
          />
        </div>
        
        {items.length > 0 && (
          <div className="aurora-navbar-menu">
            {items.map((item, index) => (
              <a key={index} href={item.href} className="aurora-navbar-link">
                {item.label}
              </a>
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
              <Button variant="icon" shape="pill" icon={<User size={20} />} aria-label="User Account" />
              <Button variant="icon" shape="pill" icon={<ShoppingCart size={20} />} aria-label="Shopping Cart" />
            </>
          )}
        </div>
      </div>
    </nav>
  );
};
