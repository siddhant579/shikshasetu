import { BookOpen, Check, Sparkles } from "lucide-react";
import { C } from "../constants";

export default function Landing({ onGetStarted }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: `linear-gradient(135deg, ${C.navy} 0%, ${C.blue} 50%, #1e4080 100%)`,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative radial gradients */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(circle at 20% 50%, rgba(66,153,225,0.15) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(246,173,85,0.1) 0%, transparent 40%)",
          pointerEvents: "none",
        }}
      />

      {/* Nav */}
      <nav
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "20px 48px",
          borderBottom: "1px solid rgba(255,255,255,0.1)",
        }}
      >
        <Logo />
        <div style={{ display: "flex", gap: 12 }}>
          <button
            onClick={onGetStarted}
            style={{
              padding: "8px 20px",
              borderRadius: 8,
              border: "1px solid rgba(255,255,255,0.3)",
              background: "transparent",
              color: "#fff",
              cursor: "pointer",
              fontSize: 14,
            }}
          >
            Sign In
          </button>
          <button
            onClick={onGetStarted}
            style={{
              padding: "8px 24px",
              borderRadius: 8,
              border: "none",
              background: "linear-gradient(135deg,#f6ad55,#ed8936)",
              color: "#fff",
              cursor: "pointer",
              fontSize: 14,
              fontWeight: 600,
            }}
          >
            Get Started Free
          </button>
        </div>
      </nav>

      {/* Hero */}
      <div
        className="ss-fade-in"
        style={{ maxWidth: 900, margin: "0 auto", padding: "80px 48px", textAlign: "center" }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            background: "rgba(246,173,85,0.15)",
            border: "1px solid rgba(246,173,85,0.4)",
            borderRadius: 100,
            padding: "6px 16px",
            marginBottom: 24,
          }}
        >
          <Sparkles size={14} color="#f6ad55" />
          <span style={{ color: "#f6ad55", fontSize: 13, fontWeight: 500 }}>
            India's First AI-Powered Question Paper Builder
          </span>
        </div>

        <h1
          style={{
            fontFamily: "'Crimson Pro',serif",
            fontSize: "clamp(2.5rem,6vw,4.5rem)",
            fontWeight: 700,
            color: "#fff",
            lineHeight: 1.15,
            marginBottom: 20,
          }}
        >
          Create Perfect Question Papers
          <br />
          <span style={{ color: "#f6ad55" }}>in Minutes, Not Hours</span>
        </h1>

        <p
          style={{
            fontSize: 18,
            color: "rgba(255,255,255,0.7)",
            maxWidth: 600,
            margin: "0 auto 40px",
            lineHeight: 1.7,
          }}
        >
          Professional LaTeX-powered question papers for Physics, Chemistry &amp; Math.
          11 templates, live preview, one-click PDF export.
        </p>

        <div
          style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}
        >
          <button
            onClick={onGetStarted}
            style={{
              padding: "14px 36px",
              borderRadius: 12,
              border: "none",
              background: "linear-gradient(135deg,#f6ad55,#ed8936)",
              color: "#fff",
              cursor: "pointer",
              fontSize: 16,
              fontWeight: 700,
              boxShadow: "0 8px 32px rgba(246,173,85,0.4)",
            }}
          >
            Start Free — 3 Papers on Us →
          </button>
          <button
            onClick={onGetStarted}
            style={{
              padding: "14px 36px",
              borderRadius: 12,
              border: "1px solid rgba(255,255,255,0.3)",
              background: "rgba(255,255,255,0.08)",
              color: "#fff",
              cursor: "pointer",
              fontSize: 16,
              backdropFilter: "blur(10px)",
            }}
          >
            View Templates
          </button>
        </div>

        {/* Stats */}
        <div
          style={{
            display: "flex",
            gap: 40,
            justifyContent: "center",
            marginTop: 64,
            flexWrap: "wrap",
          }}
        >
          {[
            ["10,000+", "Teachers"],
            ["50,000+", "Papers Created"],
            ["11", "Templates"],
            ["₹200/mo", "Only"],
          ].map(([n, l]) => (
            <div key={l} style={{ textAlign: "center" }}>
              <div
                style={{
                  fontSize: 28,
                  fontWeight: 700,
                  color: "#f6ad55",
                  fontFamily: "'Crimson Pro',serif",
                }}
              >
                {n}
              </div>
              <div style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", marginTop: 4 }}>
                {l}
              </div>
            </div>
          ))}
        </div>

        {/* Feature Pills */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 10,
            justifyContent: "center",
            marginTop: 48,
          }}
        >
          {[
            "LaTeX Math Rendering",
            "Live PDF Preview",
            "11 Templates",
            "MCQ + Subjective",
            "Image Upload",
            "Google Login",
          ].map((f) => (
            <span
              key={f}
              style={{
                padding: "6px 14px",
                borderRadius: 100,
                background: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(255,255,255,0.15)",
                color: "rgba(255,255,255,0.7)",
                fontSize: 13,
              }}
            >
              <Check size={12} style={{ marginRight: 6, verticalAlign: "middle" }} />
              {f}
            </span>
          ))}
        </div>
      </div>

      {/* Paper Preview Card */}
      <div style={{ maxWidth: 800, margin: "0 auto 80px", padding: "0 48px" }}>
        <div
          style={{
            background: "rgba(255,255,255,0.05)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,0.15)",
            borderRadius: 20,
            padding: 24,
          }}
        >
          {/* macOS-style dots */}
          <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
            {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
              <div key={c} style={{ width: 12, height: 12, borderRadius: "50%", background: c }} />
            ))}
          </div>
          {/* Paper mock */}
          <div
            style={{
              background: "#fff",
              borderRadius: 12,
              padding: 20,
              fontFamily: "'Crimson Pro',serif",
              color: "#1e293b",
            }}
          >
            <div
              style={{
                textAlign: "center",
                borderBottom: "2px solid #1a365d",
                paddingBottom: 12,
                marginBottom: 16,
              }}
            >
              <div style={{ fontSize: 14, fontWeight: 700, color: "#1a365d" }}>
                DELHI PUBLIC SCHOOL
              </div>
              <div style={{ fontSize: 12, color: "#64748b" }}>
                Physics Unit Test — Class XII | Max Marks: 70 | Time: 3 Hours
              </div>
            </div>
            <div style={{ fontSize: 13, color: "#334155", lineHeight: 1.8 }}>
              <strong>Q1.</strong> A particle moves along x-axis with velocity v ={" "}
              <em>3t² − 2t + 1</em> m/s. Find acceleration at t = 2s.{" "}
              <span style={{ color: "#94a3b8", fontSize: 11 }}>[2 marks]</span>
              <div
                style={{
                  marginTop: 8,
                  color: "#94a3b8",
                  fontSize: 11,
                  fontFamily: "'DM Sans',sans-serif",
                }}
              >
                ✦ LaTeX renders beautifully • Live preview • Export to PDF
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Logo() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      <div
        style={{
          width: 40,
          height: 40,
          background: "linear-gradient(135deg, #f6ad55, #ed8936)",
          borderRadius: 10,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <BookOpen size={22} color="#fff" />
      </div>
      <div>
        <div
          style={{
            fontFamily: "'Crimson Pro',serif",
            fontWeight: 700,
            fontSize: 22,
            color: "#fff",
            lineHeight: 1,
          }}
        >
          ShikshaSetu
        </div>
        <div
          style={{
            fontSize: 10,
            color: "rgba(255,255,255,0.5)",
            letterSpacing: 2,
            textTransform: "uppercase",
          }}
        >
          Question Paper Builder
        </div>
      </div>
    </div>
  );
}
