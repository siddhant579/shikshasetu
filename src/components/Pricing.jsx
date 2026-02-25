import { useState } from "react";
import { Check, Crown, Shield, BookOpen, RefreshCw, X, Lock } from "lucide-react";
import { C, inputStyle } from "../constants";

// ── Standalone Pricing Page ────────────────────────────────────────────────────
export function PricingPage({ onUpgrade }) {
  return (
    <div className="ss-fade-in" style={{ padding: 28, maxWidth: 900, margin: "0 auto" }}>
      <div style={{ textAlign: "center", marginBottom: 40 }}>
        <h2 style={{ fontFamily: "'Crimson Pro',serif", fontSize: 34, fontWeight: 700, color: C.gray800, marginBottom: 10 }}>
          Simple, Honest Pricing
        </h2>
        <p style={{ fontSize: 15, color: C.gray500 }}>
          Start free, upgrade when you're ready. Cancel anytime.
        </p>
      </div>
      <PricingCards onUpgrade={onUpgrade} />
    </div>
  );
}

// ── Pricing Modal ──────────────────────────────────────────────────────────────
export function PricingModal({ onUpgrade, onClose }) {
  return (
    <div
      style={{
        position: "fixed", inset: 0,
        background: "rgba(0,0,0,0.6)",
        display: "flex", alignItems: "center", justifyContent: "center",
        zIndex: 1000, backdropFilter: "blur(4px)", padding: 20,
      }}
    >
      <div
        className="ss-fade-in"
        style={{ background: C.gray50, borderRadius: 20, maxWidth: 860, width: "100%", maxHeight: "90vh", overflow: "auto" }}
      >
        <div style={{ padding: 28 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
            <div>
              <h3 style={{ fontFamily: "'Crimson Pro',serif", fontSize: 26, fontWeight: 700, color: C.gray800 }}>
                Upgrade to Pro
              </h3>
              <p style={{ fontSize: 14, color: C.gray500 }}>
                Unlock unlimited papers and all premium features
              </p>
            </div>
            <button
              onClick={onClose}
              style={{ background: C.gray200, border: "none", borderRadius: "50%", width: 32, height: 32, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}
            >
              <X size={16} color={C.gray600} />
            </button>
          </div>
          <PricingCards onUpgrade={onUpgrade} />
        </div>
      </div>
    </div>
  );
}

// ── Paywall Modal ──────────────────────────────────────────────────────────────
export function PaywallModal({ onUpgrade, onClose }) {
  return (
    <div
      style={{
        position: "fixed", inset: 0,
        background: "rgba(0,0,0,0.6)",
        display: "flex", alignItems: "center", justifyContent: "center",
        zIndex: 1000, backdropFilter: "blur(4px)",
      }}
    >
      <div
        className="ss-fade-in"
        style={{ background: "#fff", borderRadius: 20, padding: 36, maxWidth: 440, width: "90%", textAlign: "center" }}
      >
        <div
          style={{
            width: 64, height: 64, borderRadius: "50%",
            background: "#fff3cd", border: "2px solid #f6ad55",
            display: "flex", alignItems: "center", justifyContent: "center",
            margin: "0 auto 20px",
          }}
        >
          <Lock size={28} color="#f6ad55" />
        </div>

        <h3 style={{ fontFamily: "'Crimson Pro',serif", fontSize: 26, fontWeight: 700, color: C.gray800, marginBottom: 10 }}>
          Free Credits Used Up!
        </h3>
        <p style={{ fontSize: 15, color: C.gray600, lineHeight: 1.6, marginBottom: 24 }}>
          You've used all 3 free PDF downloads. Upgrade to{" "}
          <strong>ShikshaSetu Pro</strong> for unlimited papers, all templates, and more.
        </p>

        <div style={{ background: C.sky, borderRadius: 12, padding: 16, marginBottom: 24, textAlign: "left" }}>
          {["Unlimited PDF Downloads", "All 11 Pro Templates", "Full LaTeX Support", "Image & PDF Import"].map((f) => (
            <div key={f} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8, fontSize: 14, color: C.gray700 }}>
              <Check size={14} color={C.green} /> {f}
            </div>
          ))}
        </div>

        <div style={{ display: "flex", gap: 10 }}>
          <button
            onClick={onClose}
            style={{ flex: 1, padding: 11, borderRadius: 10, border: `1px solid ${C.gray200}`, background: "#fff", cursor: "pointer", fontSize: 14, color: C.gray600 }}
          >
            Maybe Later
          </button>
          <button
            onClick={onUpgrade}
            style={{ flex: 2, padding: 11, borderRadius: 10, border: "none", background: `linear-gradient(135deg,${C.navy},${C.blue})`, color: "#fff", cursor: "pointer", fontSize: 14, fontWeight: 700 }}
          >
            Upgrade — ₹200/mo →
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Shared Pricing Cards ───────────────────────────────────────────────────────
function PricingCards({ onUpgrade }) {
  const [selected, setSelected]     = useState("yearly");
  const [showPayment, setShowPayment] = useState(false);
  const [txnId, setTxnId]           = useState("");
  const [submitted, setSubmitted]   = useState(false);

  const plans = [
    {
      id: "free", name: "Free", price: 0, period: "",
      features: ["3 PDF Downloads", "3 Templates", "Basic LaTeX Support", "No Image Upload"],
      cta: "Current Plan", disabled: true,
    },
    {
      id: "monthly", name: "Monthly Pro", price: 200, period: "/month", color: C.blue,
      features: ["Unlimited Downloads", "All 11 Templates", "Full LaTeX + KaTeX", "Image Upload", "PDF Import", "Priority Support"],
      cta: "Get Monthly Pro",
    },
    {
      id: "yearly", name: "Yearly Pro", price: 2000, period: "/year", featured: true,
      badge: "Best Value", save: "₹400 savings", color: C.navy,
      features: ["Unlimited Downloads", "All 11 Templates", "Full LaTeX + KaTeX", "Image Upload", "PDF Import", "Priority Support", "Early Access Features"],
      cta: "Get Yearly Pro",
    },
  ];

  if (showPayment) {
    return (
      <PaymentPanel
        plan={selected}
        txnId={txnId}
        setTxnId={setTxnId}
        submitted={submitted}
        setSubmitted={setSubmitted}
        onUpgrade={onUpgrade}
        onBack={() => setShowPayment(false)}
      />
    );
  }

  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 18, maxWidth: 860, margin: "0 auto" }}>
        {plans.map((plan) => (
          <div
            key={plan.id}
            style={{
              background:   "#fff",
              borderRadius: 16,
              border:       plan.featured ? `2px solid ${C.blue}` : `1px solid ${C.gray200}`,
              padding:      24,
              position:     "relative",
              boxShadow:    plan.featured ? "0 8px 40px rgba(26,54,93,0.12)" : "none",
            }}
          >
            {plan.badge && (
              <div
                style={{
                  position:  "absolute",
                  top:       -12,
                  left:      "50%",
                  transform: "translateX(-50%)",
                  background: "linear-gradient(135deg,#f6ad55,#ed8936)",
                  color:     "#fff",
                  fontSize:  11,
                  fontWeight: 700,
                  padding:   "4px 16px",
                  borderRadius: 100,
                  whiteSpace: "nowrap",
                }}
              >
                {plan.badge}
              </div>
            )}

            <div style={{ marginBottom: 6 }}>
              {plan.featured && <Crown size={18} color={C.accent} style={{ marginBottom: 8 }} />}
              <div style={{ fontSize: 18, fontWeight: 700, color: C.gray800 }}>{plan.name}</div>
              {plan.save && <div style={{ fontSize: 12, color: C.green, fontWeight: 500 }}>{plan.save}</div>}
            </div>

            <div style={{ display: "flex", alignItems: "baseline", gap: 4, margin: "16px 0" }}>
              <span style={{ fontFamily: "'Crimson Pro',serif", fontSize: 40, fontWeight: 700, color: plan.featured ? C.blue : C.gray800 }}>
                {plan.price === 0 ? "Free" : `₹${plan.price.toLocaleString("en-IN")}`}
              </span>
              <span style={{ fontSize: 14, color: C.gray500 }}>{plan.period}</span>
            </div>

            <div style={{ marginBottom: 20 }}>
              {plan.features.map((f) => (
                <div key={f} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                  <Check size={14} color={plan.featured ? C.blue : C.green} />
                  <span style={{ fontSize: 13, color: C.gray700 }}>{f}</span>
                </div>
              ))}
            </div>

            <button
              onClick={plan.disabled ? null : () => { setSelected(plan.id); setShowPayment(true); }}
              disabled={plan.disabled}
              style={{
                width:        "100%",
                padding:      11,
                borderRadius: 10,
                border:       plan.featured ? "none" : `1px solid ${C.gray300}`,
                background:   plan.disabled
                  ? C.gray100
                  : plan.featured
                  ? `linear-gradient(135deg,${C.navy},${C.blue})`
                  : "#fff",
                color:        plan.disabled ? C.gray400 : plan.featured ? "#fff" : C.gray700,
                cursor:       plan.disabled ? "default" : "pointer",
                fontSize:     14,
                fontWeight:   600,
              }}
            >
              {plan.cta}
            </button>
          </div>
        ))}
      </div>

      <div style={{ textAlign: "center", marginTop: 24 }}>
        <div style={{ fontSize: 13, color: C.gray500, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
          <Shield size={14} /> UPI ID: <strong>shikshasetu@upi</strong> • Secure Manual Verification
        </div>
      </div>
    </div>
  );
}

// ── Payment Panel ──────────────────────────────────────────────────────────────
function PaymentPanel({ plan, txnId, setTxnId, submitted, setSubmitted, onUpgrade, onBack }) {
  const amount = plan === "yearly" ? "₹2,000" : "₹200";
  const label  = plan === "yearly" ? "Yearly Pro" : "Monthly Pro";

  return (
    <div style={{ maxWidth: 480, margin: "0 auto" }}>
      <div style={{ background: "#fff", borderRadius: 16, border: `1px solid ${C.gray200}`, overflow: "hidden" }}>

        {/* Header */}
        <div style={{ background: `linear-gradient(135deg, ${C.navy}, ${C.blue})`, padding: "20px 24px", color: "#fff" }}>
          <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 4 }}>Complete Your Payment</div>
          <div style={{ fontSize: 14, opacity: 0.8 }}>{amount} — {label}</div>
        </div>

        <div style={{ padding: 24 }}>
          {/* QR Code (simulated) */}
          <div style={{ textAlign: "center", marginBottom: 20 }}>
            <div
              style={{
                display:     "inline-block",
                border:      `4px solid ${C.gray800}`,
                borderRadius: 12,
                padding:     16,
                background:  "#fff",
                boxShadow:   "0 4px 20px rgba(0,0,0,0.1)",
              }}
            >
              <div
                style={{
                  width: 160, height: 160,
                  background: C.gray100,
                  borderRadius: 8,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  position: "relative",
                }}
              >
                {/* Pseudo-QR pixel grid */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(10,1fr)", gap: 3, padding: 8, width: "100%", height: "100%", position: "absolute", inset: 0 }}>
                  {Array.from({ length: 100 }).map((_, idx) => (
                    <div
                      key={idx}
                      style={{
                        borderRadius: 2,
                        background: (idx % 7 === 0 || idx % 11 === 0 || idx % 13 === 0) ? C.gray800 : "transparent",
                      }}
                    />
                  ))}
                </div>
                {/* Logo in centre */}
                <div
                  style={{
                    position:   "absolute",
                    width:       36, height: 36,
                    background:  "#fff",
                    display:     "flex", alignItems: "center", justifyContent: "center",
                    borderRadius: 8,
                    boxShadow:   "0 2px 8px rgba(0,0,0,0.15)",
                  }}
                >
                  <BookOpen size={18} color={C.blue} />
                </div>
              </div>
            </div>

            <div style={{ fontSize: 13, color: C.gray600, marginTop: 12 }}>
              Scan with GPay, PhonePe, or Paytm
            </div>
            <div style={{ fontSize: 16, fontWeight: 700, color: C.blue, marginTop: 6, letterSpacing: 1 }}>
              shikshasetu@upi
            </div>
            <div style={{ display: "flex", gap: 8, justifyContent: "center", marginTop: 8 }}>
              {["GPay", "PhonePe", "Paytm", "BHIM"].map((p) => (
                <span key={p} style={{ fontSize: 11, padding: "3px 10px", borderRadius: 100, background: C.gray100, color: C.gray600 }}>
                  {p}
                </span>
              ))}
            </div>
          </div>

          {/* Transaction ID field */}
          <div style={{ borderTop: `1px solid ${C.gray100}`, paddingTop: 20 }}>
            <label style={{ fontSize: 13, fontWeight: 600, color: C.gray700, display: "block", marginBottom: 8 }}>
              Transaction ID / UTR Number
            </label>
            <input
              value={txnId}
              onChange={(e) => setTxnId(e.target.value)}
              placeholder="e.g. 407928374610293"
              style={{ ...inputStyle, marginBottom: 16 }}
            />

            {submitted ? (
              <div style={{ padding: 14, borderRadius: 10, background: C.green + "15", border: `1px solid ${C.green}`, textAlign: "center" }}>
                <Check size={20} color={C.green} style={{ display: "block", margin: "0 auto 8px" }} />
                <div style={{ fontSize: 14, fontWeight: 600, color: C.green }}>Payment Submitted!</div>
                <div style={{ fontSize: 12, color: C.gray600, marginTop: 4 }}>
                  We'll verify and activate your account within 2 hours.
                </div>
                <button
                  onClick={onUpgrade}
                  style={{ marginTop: 12, padding: "8px 20px", borderRadius: 8, border: "none", background: C.green, color: "#fff", cursor: "pointer", fontSize: 13, fontWeight: 600 }}
                >
                  Continue (Demo)
                </button>
              </div>
            ) : (
              <button
                onClick={() => txnId && setSubmitted(true)}
                disabled={!txnId}
                style={{
                  width:        "100%",
                  padding:      13,
                  borderRadius: 10,
                  border:       "none",
                  background:   txnId ? `linear-gradient(135deg,${C.navy},${C.blue})` : C.gray200,
                  color:        txnId ? "#fff" : C.gray400,
                  cursor:       txnId ? "pointer" : "not-allowed",
                  fontSize:     15,
                  fontWeight:   700,
                }}
              >
                Submit Payment →
              </button>
            )}
          </div>

          <button
            onClick={onBack}
            style={{ width: "100%", padding: 8, marginTop: 10, border: "none", background: "none", cursor: "pointer", fontSize: 13, color: C.gray500 }}
          >
            ← Back to Plans
          </button>
        </div>
      </div>
    </div>
  );
}
