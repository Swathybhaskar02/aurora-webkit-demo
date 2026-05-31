import React from "react";
import { X, Heart, Trash2 } from "lucide-react";
import { Button } from "./Button";

export interface WishlistItem {
  title: string;
  subtitle: string;
  price: string;
  imageUrl: string;
}

export interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  wishlist: WishlistItem[];
  onMoveToCart: (product: WishlistItem) => void;
  onRemove: (product: WishlistItem) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  isOpen,
  onClose,
  wishlist,
  onMoveToCart,
  onRemove,
}) => {
  return (
    <div className={`tg-drawer ${isOpen ? "tg-drawer--open" : ""}`}>
      <div className="tg-drawer-header">
        <span className="tg-drawer-title">
          <Heart size={20} className="text-accent" />
          <span>Wishlist</span>
        </span>
        <button 
          type="button" 
          className="tg-drawer-close" 
          onClick={onClose}
          aria-label="Close wishlist drawer"
        >
          <X size={20} />
        </button>
      </div>
      
      <div className="tg-drawer-body">
        {wishlist.length === 0 ? (
          <div className="tg-drawer-empty">
            <Heart size={48} strokeWidth={1} className="tg-drawer-empty-icon" />
            <p>Your wishlist is currently empty.</p>
            <Button variant="primary" onClick={onClose}>
              Browse Collections
            </Button>
          </div>
        ) : (
          wishlist.map((item) => (
            <div key={item.title} className="tg-drawer-item">
              <div className="tg-drawer-item-img">
                <img src={item.imageUrl} alt={item.title} />
              </div>
              <div className="tg-drawer-item-info">
                <div>
                  <h4 className="tg-drawer-item-title">{item.title}</h4>
                  <p className="tg-drawer-item-subtitle">{item.subtitle}</p>
                </div>
                <div className="tg-drawer-item-actions" style={{ marginTop: "0.75rem" }}>
                  <Button variant="secondary" onClick={() => onMoveToCart(item)}>
                    Add to Cart
                  </Button>
                  <button 
                    type="button" 
                    className="tg-item-remove-btn"
                    onClick={() => onRemove(item)}
                    title="Remove from Wishlist"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
              <div className="tg-drawer-item-price">
                {item.price}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default WishlistDrawer;
