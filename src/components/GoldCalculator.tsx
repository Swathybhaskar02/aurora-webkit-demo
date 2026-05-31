import React from "react";
import { Calculator, Check } from "lucide-react";

export const GoldCalculator: React.FC = () => {
  const [weight, setWeight] = React.useState(10);
  const [purity, setPurity] = React.useState<"22kt" | "18kt">("22kt");
  const [lockName, setLockName] = React.useState("");
  const [lockPhone, setLockPhone] = React.useState("");
  const [success, setSuccess] = React.useState(false);

  const rate = purity === "22kt" ? 72.50 : 59.80;
  const value = weight * rate;
  const making = value * 0.12; // 12% making charges
  const wastage = value * 0.025; // 2.5% wastage charge
  const gst = (value + making + wastage) * 0.03; // 3% GST
  const total = value + making + wastage + gst;

  const handleRateLock = (e: React.FormEvent) => {
    e.preventDefault();
    if (!lockName || !lockPhone) {
      alert("Please enter Name and Phone to Lock Gold Rate.");
      return;
    }
    setSuccess(true);
    setTimeout(() => {
      setSuccess(false);
      setLockName("");
      setLockPhone("");
    }, 3000);
  };

  return (
    <div className="tg-calculator-card">
      <div className="tg-section-header" style={{ marginBottom: "2rem" }}>
        <Calculator size={40} className="tg-section-icon" />
        <h2 className="tg-section-title">Gold Rate & Estimator</h2>
        <p className="tg-section-subtitle">Compute gold prices based on today's live rate ticker and book/lock your price.</p>
      </div>

      <div className="tg-calculator-grid">
        <div className="tg-calculator-left">
          <div className="tg-form-group">
            <label className="tg-form-label">Select Purity</label>
            <div className="tg-choice-grid">
              <button
                type="button"
                className={`tg-choice-btn ${purity === "22kt" ? "tg-choice-btn--active" : ""}`}
                onClick={() => setPurity("22kt")}
              >
                Heritage Gold (22KT)
              </button>
              <button
                type="button"
                className={`tg-choice-btn ${purity === "18kt" ? "tg-choice-btn--active" : ""}`}
                onClick={() => setPurity("18kt")}
              >
                Italian Modern (18KT)
              </button>
            </div>
          </div>

          <div className="tg-form-group">
            <label className="tg-form-label">Gold Weight (Grams)</label>
            <input
              type="number"
              min="1"
              className="tg-form-input"
              value={weight || ""}
              onChange={(e) => setWeight(Math.max(0, parseFloat(e.target.value) || 0))}
            />
          </div>

          <form className="tg-form-group" onSubmit={handleRateLock} style={{ gap: "0.75rem", marginTop: "0.5rem" }}>
            <label className="tg-form-label">Lock Rate Today</label>
            <input
              type="text"
              placeholder="Your Name"
              className="tg-form-input"
              value={lockName}
              onChange={(e) => setLockName(e.target.value)}
            />
            <input
              type="tel"
              placeholder="Phone Number"
              className="tg-form-input"
              value={lockPhone}
              onChange={(e) => setLockPhone(e.target.value)}
            />
            <button type="submit" className="tg-lock-btn">
              Book & Lock Gold Rate
            </button>
          </form>
        </div>

        <div className="tg-calculator-right">
          <div>
            <h3 className="tg-calc-title">Price Breakdown</h3>
            <p className="tg-calc-subtitle">Estimates based on current ticker rates.</p>
            
            {success ? (
              <div className="tg-success-state" style={{ height: "auto", padding: "1rem" }}>
                <div className="tg-success-icon" style={{ width: "48px", height: "48px" }}>
                  <Check size={20} />
                </div>
                <h4 className="tg-success-title" style={{ fontSize: "1.1rem" }}>Rate Locked!</h4>
                <p className="tg-success-desc" style={{ fontSize: "0.78rem" }}>
                  Today's price of ${rate}/g locked for 48 hrs. Ref: LCK-{Math.floor(1000 + Math.random() * 9000)}.
                </p>
              </div>
            ) : (
              <div className="tg-calc-table">
                <div className="tg-calc-row">
                  <span>Live Metal Rate</span>
                  <span className="tg-calc-row-val">${rate}/g</span>
                </div>
                <div className="tg-calc-row">
                  <span>Metal Value ({weight}g)</span>
                  <span className="tg-calc-row-val">${value.toFixed(2)}</span>
                </div>
                <div className="tg-calc-row">
                  <span>Making Charges (12%)</span>
                  <span className="tg-calc-row-val">${making.toFixed(2)}</span>
                </div>
                <div className="tg-calc-row">
                  <span>Est. Wastage (2.5%)</span>
                  <span className="tg-calc-row-val">${wastage.toFixed(2)}</span>
                </div>
                <div className="tg-calc-row">
                  <span>GST / Taxes (3%)</span>
                  <span className="tg-calc-row-val">${gst.toFixed(2)}</span>
                </div>
                <div className="tg-calc-row tg-calc-row--final">
                  <span>Grand Total</span>
                  <span className="tg-calc-row-val">${total.toFixed(2)}</span>
                </div>
              </div>
            )}
          </div>
          <p className="tg-calc-subtitle" style={{ margin: "1rem 0 0 0", fontSize: "0.72rem", textAlign: "center" }}>
            *Calculations exclude custom stone charges. Final weights vary slightly post-crafting.
          </p>
        </div>
      </div>
    </div>
  );
};

export default GoldCalculator;
