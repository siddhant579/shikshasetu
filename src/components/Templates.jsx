import { useState } from "react";
import { Lock, Crown } from "lucide-react";
import { C, TEMPLATES } from "../constants";

export default function Templates({ onUse, isPro, setShowPricing }) {
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <div className="ss-fade-in" style={{ padding: 28, maxWidth: 1100, margin: "0 auto" }}>
      <div style={{ marginBottom: 24 }}>
        <h2 style={{ fontSize: 22, fontWeight: 700, color: C.gray800, fontFamily: "'Crimson Pro',serif", marginBottom: 6 }}>
          Template Gallery
        </h2>
        <p style={{ fontSize: 14, color: C.gray500 }}>
          11 professional templates for every exam type. Pro templates require an active subscription.
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))", gap: 18 }}>
        {TEMPLATES.map((t) => {
          const locked = t.pro && !isPro;
          const hovered = hoveredId === t.id;

          return (
            <div
              key={t.id}
              onMouseEnter={() => setHoveredId(t.id)}
              onMouseLeave={() => setHoveredId(null)}
              style={{
                background:   "#fff",
                borderRadius: 14,
                border:       `1px solid ${C.gray200}`,
                overflow:     "hidden",
                transition:   "all .25s",
                transform:    hovered ? "translateY(-3px)" : "none",
                boxShadow:    hovered ? "0 8px 30px rgba(0,0,0,0.1)" : "none",
              }}
            >
              {/* Thumbnail */}
              <div
                style={{
                  height:     120,
                  background: `linear-gradient(135deg, ${t.color} 0%, ${t.accent} 100%)`,
                  position:   "relative",
                  display:    "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <span style={{ fontSize: 40 }}>{t.icon}</span>

                {locked && (
                  <div
                    style={{
                      position:   "absolute",
                      inset:      0,
                      background: "rgba(0,0,0,0.45)",
                      display:    "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexDirection: "column",
                      gap: 4,
                    }}
                  >
                    <Lock size={20} color="#fff" />
                    <span style={{ fontSize: 11, color: "#fff", fontWeight: 600 }}>Pro Only</span>
                  </div>
                )}

                {t.pro && !locked && (
                  <div style={{ position: "absolute", top: 10, right: 10 }}>
                    <Crown size={16} color="#f6ad55" />
                  </div>
                )}

                {t.custom && (
                  <div style={{ position: "absolute", bottom: 8, left: 8 }}>
                    <span style={{ fontSize: 10, padding: "2px 8px", borderRadius: 100, background: "rgba(255,255,255,0.2)", color: "#fff" }}>
                      Fully Customizable
                    </span>
                  </div>
                )}
              </div>

              {/* Card Body */}
              <div style={{ padding: 16 }}>
                <div style={{ fontSize: 15, fontWeight: 600, color: C.gray800, marginBottom: 5 }}>{t.name}</div>
                <div style={{ fontSize: 12, color: C.gray500, marginBottom: 14, lineHeight: 1.5 }}>{t.desc}</div>

                <button
                  onClick={locked ? () => setShowPricing(true) : () => onUse(t)}
                  style={{
                    width:        "100%",
                    padding:      8,
                    borderRadius: 8,
                    border:       "none",
                    background:   locked
                      ? C.gray100
                      : `linear-gradient(135deg, ${t.color}, ${t.accent})`,
                    color:        locked ? C.gray400 : "#fff",
                    cursor:       "pointer",
                    fontSize:     13,
                    fontWeight:   600,
                    display:      "flex",
                    alignItems:   "center",
                    justifyContent: "center",
                    gap: 6,
                  }}
                >
                  {locked ? (
                    <><Lock size={13} /> Unlock with Pro</>
                  ) : (
                    <>Use Template →</>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
