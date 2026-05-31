import React from "react";
import { Button } from "./Button";
import "../styles/components/footer.css";

export interface FooterLinkGroup {
  title: string;
  items: { label: string; href: string }[];
}

export interface FooterSocialLink {
  icon: React.ReactNode;
  href: string;
  label: string;
}

export interface FooterProps {
  logo?: React.ReactNode;
  brandDescription?: string;
  linkGroups?: FooterLinkGroup[];
  socialLinks?: FooterSocialLink[];
  copyrightText?: string;
  showNewsletter?: boolean;
  onNewsletterSubmit?: (email: string) => void;
  className?: string;
}

export const Footer: React.FC<FooterProps> = ({
  logo,
  brandDescription,
  linkGroups = [],
  socialLinks = [],
  copyrightText = "© All rights reserved.",
  showNewsletter = false,
  onNewsletterSubmit,
  className = "",
}) => {
  const [email, setEmail] = React.useState("");

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onNewsletterSubmit && email) {
      onNewsletterSubmit(email);
      setEmail("");
    }
  };

  return (
    <footer className={`footer-container ${className}`}>
      <div className="footer-grid">
        <div className="footer-brand">
          {logo && <div className="footer-logo">{logo}</div>}
          {brandDescription && <p className="footer-brand-text">{brandDescription}</p>}

          {showNewsletter && (
            <div className="mt-4">
              <h4 className="footer-col-title" style={{ marginBottom: "0.5rem", fontSize: "1rem" }}>
                Subscribe
              </h4>
              <p className="footer-brand-text" style={{ fontSize: "0.85rem" }}>
                Join our newsletter for exclusive offers.
              </p>
              <form onSubmit={handleNewsletterSubmit} className="footer-newsletter-form">
                <input
                  type="email"
                  placeholder="Email address"
                  className="footer-newsletter-input"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                />
                <Button type="submit" variant="primary">
                  Join
                </Button>
              </form>
            </div>
          )}
        </div>

        {linkGroups.map((group, idx) => (
          <div key={idx} className="footer-col">
            <h3 className="footer-col-title">{group.title}</h3>
            <ul className="list-none p-0 m-0">
              {group.items.map((item, itemIdx) => (
                <li key={itemIdx}>
                  <a href={item.href} className="footer-link">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="footer-bottom">
        <div className="footer-copyright">{copyrightText}</div>

        {socialLinks.length > 0 && (
          <div className="footer-socials">
            {socialLinks.map((social, idx) => (
              <a
                key={idx}
                href={social.href}
                className="footer-social-link"
                aria-label={social.label}
              >
                {social.icon}
              </a>
            ))}
          </div>
        )}
      </div>
    </footer>
  );
};
