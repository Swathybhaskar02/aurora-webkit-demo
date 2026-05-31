import React from "react";
import { X, Sparkles, Check, Upload } from "lucide-react";

export interface CustomInquiryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CustomInquiryDrawer: React.FC<CustomInquiryDrawerProps> = ({
  isOpen,
  onClose,
}) => {
  const [success, setSuccess] = React.useState(false);
  const [form, setForm] = React.useState({
    name: "",
    phone: "",
    language: "Tamil",
    type: "Name Pendant",
    budget: "$2,000 - $5,000",
    goldPurity: "22KT Imperial Yellow",
    diamonds: "Pave Accent Diamonds",
    notes: "",
    file: null as File | null
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone) {
      alert("Please fill in your Name and Phone Number.");
      return;
    }
    setSuccess(true);
    setTimeout(() => {
      setSuccess(false);
      onClose();
      setForm({
        name: "",
        phone: "",
        language: "Tamil",
        type: "Name Pendant",
        budget: "$2,000 - $5,000",
        goldPurity: "22KT Imperial Yellow",
        diamonds: "Pave Accent Diamonds",
        notes: "",
        file: null
      });
    }, 2500);
  };

  return (
    <div className={`tg-drawer ${isOpen ? "tg-drawer--open" : ""}`}>
      <div className="tg-drawer-header">
        <span className="tg-drawer-title">
          <Sparkles size={20} className="text-accent" />
          <span>Bespoke Commission</span>
        </span>
        <button 
          type="button" 
          className="tg-drawer-close" 
          onClick={onClose}
          aria-label="Close inquiry drawer"
        >
          <X size={20} />
        </button>
      </div>
      
      <div className="tg-drawer-body">
        {success ? (
          <div className="tg-success-state">
            <div className="tg-success-icon">
              <Check size={32} />
            </div>
            <h3 className="tg-success-title">Request Submitted!</h3>
            <p className="tg-success-desc">
              Our master designers will contact you within 2 hours. Ref: INQ-{Math.floor(1000 + Math.random() * 9000)}.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            <div className="tg-form-group">
              <label className="tg-form-label">Jewellery Type</label>
              <select 
                className="tg-form-select"
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value })}
              >
                <option value="Name Pendant">Custom Name Pendant</option>
                <option value="Bridal Set">Heritage Bridal Set</option>
                <option value="Traditional Thali">Sacred Wedding Thali</option>
                <option value="Custom Bangles">Bespoke Ornaments</option>
              </select>
            </div>

            {form.type === "Name Pendant" && (
              <div className="tg-form-group">
                <label className="tg-form-label">Preferred Script / Language</label>
                <div className="tg-choice-grid">
                  {["Tamil", "Arabic", "English", "Hindi", "Malayalam"].map((lang) => (
                    <button
                      key={lang}
                      type="button"
                      className={`tg-choice-btn ${form.language === lang ? "tg-choice-btn--active" : ""}`}
                      onClick={() => setForm({ ...form, language: lang })}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="tg-form-group">
              <label className="tg-form-label">Gold Purity Type</label>
              <select 
                className="tg-form-select"
                value={form.goldPurity}
                onChange={(e) => setForm({ ...form, goldPurity: e.target.value })}
              >
                <option value="22KT Imperial Yellow">Heritage Gold (22KT)</option>
                <option value="18KT Italian Rose">Italian Rose Gold (18KT)</option>
                <option value="18KT Italian White">Italian White Gold (18KT)</option>
              </select>
            </div>

            <div className="tg-form-group">
              <label className="tg-form-label">Diamond Inclusions</label>
              <select 
                className="tg-form-select"
                value={form.diamonds}
                onChange={(e) => setForm({ ...form, diamonds: e.target.value })}
              >
                <option value="No Diamonds">No Diamonds (Solid Gold Only)</option>
                <option value="Pave Accent Diamonds">Pave Accent Diamonds</option>
                <option value="Premium Solitaires">Premium Solitaires</option>
              </select>
            </div>

            <div className="tg-form-group">
              <label className="tg-form-label">Target Budget</label>
              <select 
                className="tg-form-select"
                value={form.budget}
                onChange={(e) => setForm({ ...form, budget: e.target.value })}
              >
                <option value="Under $1,000">Under $1,000</option>
                <option value="$1,000 - $2,000">$1,000 - $2,000</option>
                <option value="$2,000 - $5,000">$2,000 - $5,000</option>
                <option value="Over $5,000">Over $5,000</option>
              </select>
            </div>

            <div className="tg-form-group">
              <label className="tg-form-label">Design Reference</label>
              <div className="tg-upload-area" onClick={() => {
                const mockFile = new File([""], "my_gold_pendant_concept.png");
                setForm({ ...form, file: mockFile });
              }}>
                {form.file ? (
                  <span className="tg-upload-filename">
                    <Check size={16} />
                    <span>{form.file.name}</span>
                  </span>
                ) : (
                  <>
                    <Upload size={20} className="tg-upload-icon" />
                    <span className="tg-upload-text">Upload drawing or ref photo</span>
                  </>
                )}
              </div>
            </div>

            <div className="tg-form-group">
              <label className="tg-form-label">Custom Specifications / Notes</label>
              <textarea 
                placeholder="Enter names, chain length, or design comments..."
                className="tg-form-textarea"
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
              />
            </div>

            <div className="tg-form-group" style={{ borderTop: "1px solid var(--border)", paddingTop: "1.25rem", marginTop: "0.5rem" }}>
              <label className="tg-form-label">Your Details</label>
              <input
                type="text"
                required
                placeholder="Your Full Name"
                className="tg-form-input"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
              <input
                type="tel"
                required
                placeholder="WhatsApp Phone Number"
                className="tg-form-input"
                value={form.phone}
                style={{ marginTop: "0.5rem" }}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
            </div>

            <button type="submit" className="tg-drawer-checkout-btn" style={{ background: "var(--accent)", color: "var(--surface)", marginTop: "1rem" }}>
              <Sparkles size={16} />
              <span>Submit Bespoke Commission</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default CustomInquiryDrawer;
