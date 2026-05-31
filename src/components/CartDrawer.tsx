import React from "react";
import { X, ShoppingBag, Trash2, Minus, Plus, MessageCircle } from "lucide-react";
import { Button } from "./Button";

export interface CartItem {
  product: {
    title: string;
    subtitle: string;
    price: string;
    imageUrl: string;
  };
  quantity: number;
}

export interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (title: string, amount: number) => void;
  onRemove: (title: string) => void;
  onCheckout: () => void;
  subtotal: number;
  makingCharges: number;
  wastageCharge: number;
  estimatedTax: number;
  grandTotal: number;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemove,
  onCheckout,
  subtotal,
  makingCharges,
  wastageCharge,
  estimatedTax,
  grandTotal,
}) => {
  return (
    <div className={`tg-drawer ${isOpen ? "tg-drawer--open" : ""}`}>
      <div className="tg-drawer-header">
        <span className="tg-drawer-title">
          <ShoppingBag size={20} className="text-accent" />
          <span>Your Vault</span>
        </span>
        <button 
          type="button" 
          className="tg-drawer-close" 
          onClick={onClose}
          aria-label="Close cart drawer"
        >
          <X size={20} />
        </button>
      </div>
      
      <div className="tg-drawer-body">
        {cart.length === 0 ? (
          <div className="tg-drawer-empty">
            <ShoppingBag size={48} strokeWidth={1} className="tg-drawer-empty-icon" />
            <p>Your shopping vault is currently empty.</p>
            <Button variant="primary" onClick={onClose}>
              Browse Collections
            </Button>
          </div>
        ) : (
          cart.map((item) => (
            <div key={item.product.title} className="tg-drawer-item">
              <div className="tg-drawer-item-img">
                <img src={item.product.imageUrl} alt={item.product.title} />
              </div>
              <div className="tg-drawer-item-info">
                <div>
                  <h4 className="tg-drawer-item-title">{item.product.title}</h4>
                  <p className="tg-drawer-item-subtitle">{item.product.subtitle}</p>
                </div>
                <div className="tg-drawer-item-actions">
                  <div className="tg-quantity-control">
                    <button 
                      type="button" 
                      className="tg-quantity-btn"
                      onClick={() => onUpdateQuantity(item.product.title, -1)}
                    >
                      <Minus size={12} />
                    </button>
                    <span className="tg-quantity-val">{item.quantity}</span>
                    <button 
                      type="button" 
                      className="tg-quantity-btn"
                      onClick={() => onUpdateQuantity(item.product.title, 1)}
                    >
                      <Plus size={12} />
                    </button>
                  </div>
                  <button 
                    type="button" 
                    className="tg-item-remove-btn"
                    onClick={() => onRemove(item.product.title)}
                    title="Remove from Cart"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
              <div className="tg-drawer-item-price">
                {item.product.price}
              </div>
            </div>
          ))
        )}
      </div>

      {cart.length > 0 && (
        <div className="tg-drawer-footer">
          <div className="tg-summary-row">
            <span>Gold Value</span>
            <span className="tg-summary-row-val">${subtotal.toLocaleString()}</span>
          </div>
          <div className="tg-summary-row">
            <span>Making Charges (12%)</span>
            <span className="tg-summary-row-val">${makingCharges.toLocaleString(undefined, { maximumFractionDigits: 2 })}</span>
          </div>
          <div className="tg-summary-row">
            <span>Est. Wastage (2.5%)</span>
            <span className="tg-summary-row-val">${wastageCharge.toLocaleString(undefined, { maximumFractionDigits: 2 })}</span>
          </div>
          <div className="tg-summary-row">
            <span>GST / Tax (3%)</span>
            <span className="tg-summary-row-val">${estimatedTax.toLocaleString(undefined, { maximumFractionDigits: 2 })}</span>
          </div>
          <div className="tg-summary-row tg-summary-row--total">
            <span>Grand Total</span>
            <span className="tg-summary-row-val">${grandTotal.toLocaleString(undefined, { maximumFractionDigits: 2 })}</span>
          </div>
          
          <button 
            type="button" 
            className="tg-drawer-checkout-btn"
            onClick={onCheckout}
          >
            <MessageCircle size={20} fill="white" stroke="none" />
            <span>Place Order via WhatsApp</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default CartDrawer;
