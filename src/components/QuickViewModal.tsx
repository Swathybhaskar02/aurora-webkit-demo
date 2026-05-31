import React from "react";
import { X } from "lucide-react";
import { Button } from "./Button";

export interface QuickViewProduct {
  title: string;
  subtitle: string;
  price: string;
  imageUrl: string;
  badgeText?: string;
}

export interface QuickViewModalProps {
  product: QuickViewProduct | null;
  onClose: () => void;
  onAddToCart: (product: QuickViewProduct) => void;
  onAddToWishlist: (product: QuickViewProduct) => void;
  inWishlist: boolean;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({
  product,
  onClose,
  onAddToCart,
  onAddToWishlist,
  inWishlist,
}) => {
  if (!product) return null;

  const isItalian = product.subtitle.toLowerCase().includes("italian") || product.title.toLowerCase().includes("italian");
  const isNecklace = product.title.toLowerCase().includes("necklace") || product.title.toLowerCase().includes("haram");
  const isBangle = product.title.toLowerCase().includes("bangle") || product.title.toLowerCase().includes("bracelet");

  return (
    <div className={`tg-modal tg-modal--open`}>
      <button 
        type="button" 
        className="tg-modal-close" 
        onClick={onClose}
        aria-label="Close modal"
      >
        <X size={20} />
      </button>
      
      <div className="tg-modal-left">
        <div className="tg-modal-img-wrapper">
          <img src={product.imageUrl} alt={product.title} />
        </div>
      </div>
      
      <div className="tg-modal-right">
        <div>
          <h3 className="tg-modal-title">{product.title}</h3>
          <div className="tg-modal-price">{product.price}</div>
          
          <p className="tg-modal-desc">
            Exclusively designed and hand-crafted by Trichy Gold master artisans, this piece features 
            highly detailed visual layouts. Perfect as a gift or for special occasions. Features a lifetime buy-back policy.
          </p>
          
          <div className="tg-modal-specs">
            <div className="tg-modal-spec-row">
              <span className="tg-modal-spec-label">Metal Purity</span>
              <span className="tg-modal-spec-val">
                {isItalian ? "18KT Gold (75.0%)" : "22KT Imperial Gold (91.6%)"}
              </span>
            </div>
            <div className="tg-modal-spec-row">
              <span className="tg-modal-spec-label">Approximate Weight</span>
              <span className="tg-modal-spec-val">
                {isNecklace ? "32.4 grams" : isBangle ? "18.2 grams" : "6.8 grams"}
              </span>
            </div>
            <div className="tg-modal-spec-row">
              <span className="tg-modal-spec-label">Stone Detail</span>
              <span className="tg-modal-spec-val">
                {product.subtitle.toLowerCase().includes("solitaire") || product.subtitle.toLowerCase().includes("diamond") 
                  ? "VVS-VS Clarity Solitaire" 
                  : "AAA Ruby / Emerald Accents"}
              </span>
            </div>
            <div className="tg-modal-spec-row">
              <span className="tg-modal-spec-label">Region Customisation</span>
              <span className="tg-modal-spec-val">Tamil Nadu & Pan-South Indian Customs Supported</span>
            </div>
          </div>
        </div>
        
        <div className="tg-modal-actions">
          <Button variant="primary" className="w-full" onClick={() => onAddToCart(product)}>
            Add to Cart
          </Button>
          <Button variant="secondary" className="w-full" onClick={() => onAddToWishlist(product)}>
            {inWishlist ? "Remove from Wishlist" : "Add to Wishlist"}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default QuickViewModal;
