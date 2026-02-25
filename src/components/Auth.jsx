import { useState } from "react";
import { ArrowLeft, BookOpen, Check, RefreshCw } from "lucide-react";
import { C, inputStyle } from "../constants";

export default function Auth({ onAuth, onBack }) {
  const [mode, setMode]       = useState("login"); // login | signup | otp
  const [form, setForm]       = useState({ email: "", name: "", otp: "" });
  const [loading, setLoading] = useState(false);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = () => {
    setLoading(true);
    setTimeout(() => {
      if (mode !== "otp") {
        setMode("otp");
      } else {
        onAuth({
          name:   form.name || "Teacher",
          email:  form.email,
          avatar: (form.name || "T")[0].toUpperCase(),
        });
      }
      setLoading(false);
    }, 1200);
  };

  const handleGoogle = () => {
    setLoading(true);
    setTimeout(
      () => onAuth({ name: "Rajesh Kumar", email: "rajesh@gmail.com", avatar: "R" }),
      900
    );
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        background: C.gray50,
      }}
    >
      {/* ── Left Panel ── */}
      <div
        style={{
          background: `linear-gradient(135deg, ${C.navy} 0%, ${C.blue} 100%)`,
          padding: 48,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* decorative circle */}
        <div
          style={{
            position: "absolute",
            top: -80,
            right: -80,
            width: 300,
            height: 300,
            borderRadius: "50%",
            background: "rgba(66,153,225,0.1)",
          }}
        />

        <button
          onClick={onBack}
          style={{
            position: "absolute",
            top: 24,
            left: 24,
            background: "rgba(255,255,255,0.1)",
            border: "none",
            color: "#fff",
            padding: "6px 14px",
            borderRadius: 8,
            cursor: "pointer",
            fontSize: 13,
            display: "flex",
            alignItems: "center",
            gap: 6,
          }}
        >
          <ArrowLeft size={14} /> Back
        </button>

        <div style={{ position: "relative" }}>
          {/* Logo */}
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 48 }}>
            <div
              style={{
                width: 48,
                height: 48,
                background: "linear-gradient(135deg,#f6ad55,#ed8936)",
                borderRadius: 12,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <BookOpen size={26} color="#fff" />
            </div>
            <div>
              <div
                style={{
                  fontFamily: "'Crimson Pro',serif",
                  fontWeight: 700,
                  fontSize: 26,
                  color: "#fff",
                }}
              >
                ShikshaSetu
              </div>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.5)", letterSpacing: 2 }}>
                QUESTION PAPER BUILDER
              </div>
            </div>
          </div>

          <h2
            style={{
              fontFamily: "'Crimson Pro',serif",
              fontSize: 36,
              fontWeight: 700,
              color: "#fff",
              marginBottom: 16,
              lineHeight: 1.2,
            }}
          >
            Build. Preview.
            <br />
            Export. Teach.
          </h2>
          <p
            style={{
              color: "rgba(255,255,255,0.65)",
              lineHeight: 1.7,
              marginBottom: 40,
              fontSize: 15,
            }}
          >
            Join 10,000+ Indian teachers creating professional question papers with
            LaTeX rendering and beautiful templates.
          </p>

          {[
            ["3 Free Downloads",    "No credit card needed"],
            ["LaTeX + KaTeX Engine", "Perfect math rendering"],
            ["11 Templates",        "CBSE, JEE, NEET & more"],
          ].map(([title, sub]) => (
            <div key={title} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
              <div
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 8,
                  background: "rgba(246,173,85,0.2)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <Check size={14} color="#f6ad55" />
              </div>
              <div>
                <div style={{ color: "#fff", fontSize: 14, fontWeight: 500 }}>{title}</div>
                <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 12 }}>{sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Right Panel ── */}
      <div
        className="ss-fade-in"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 48,
        }}
      >
        <div style={{ width: "100%", maxWidth: 420 }}>
          <h3
            style={{
              fontFamily: "'Crimson Pro',serif",
              fontSize: 28,
              fontWeight: 700,
              color: C.gray800,
              marginBottom: 6,
            }}
          >
            {mode === "otp" ? "Enter OTP" : mode === "login" ? "Welcome Back" : "Create Account"}
          </h3>
          <p style={{ color: C.gray500, fontSize: 14, marginBottom: 32 }}>
            {mode === "otp"
              ? `OTP sent to ${form.email}`
              : mode === "login"
              ? "Sign in to your ShikshaSetu account"
              : "Start your free account today"}
          </p>

          {mode !== "otp" && (
            <>
              {/* Google Button */}
              <button
                onClick={handleGoogle}
                disabled={loading}
                style={{
                  width: "100%",
                  padding: 12,
                  borderRadius: 10,
                  border: `1px solid ${C.gray200}`,
                  background: "#fff",
                  cursor: "pointer",
                  fontSize: 15,
                  fontWeight: 500,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 10,
                  color: C.gray700,
                  marginBottom: 20,
                }}
              >
                {/* Inline Google icon */}
                <svg width="18" height="18" viewBox="0 0 48 48">
                  <path fill="#FFC107" d="M43.6 20.1H24v7.8h11.3c-1.6 5.6-6.9 9.6-13.3 9.6-7.7 0-14-6.3-14-14S14.3 9.5 22 9.5c3.4 0 6.5 1.2 8.9 3.2l5.8-5.8C32.8 4.1 27.7 2 22 2 9.9 2 0 11.9 0 24s9.9 22 22 22c11.6 0 21.4-8.2 21.4-22 0-1.3-.1-2.6-.3-3.9z"/>
                  <path fill="#FF3D00" d="M6.3 14.7l6.7 4.9C14.8 15.1 18.1 12.5 22 12.5c3.4 0 6.5 1.2 8.9 3.2l5.8-5.8C32.8 4.1 27.7 2 22 2 15.1 2 9.2 5.5 6.3 14.7z"/>
                  <path fill="#4CAF50" d="M22 46c5.5 0 10.5-1.9 14.4-5.2l-6.7-5.4C27.5 37 24.8 38 22 38c-6.2 0-11.5-3.9-13.2-9.4l-6.7 5.2C5.7 42.3 13.2 46 22 46z"/>
                  <path fill="#1976D2" d="M43.6 20.1H24v7.8h11.3c-.8 2.8-2.7 5.2-5.2 6.8l6.7 5.4C40.7 36.4 44 30.7 44 24c0-1.3-.1-2.6-.4-3.9z"/>
                </svg>
                Continue with Google
              </button>

              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
                <div style={{ flex: 1, height: 1, background: C.gray200 }} />
                <span style={{ color: C.gray400, fontSize: 12 }}>or via email OTP</span>
                <div style={{ flex: 1, height: 1, background: C.gray200 }} />
              </div>
            </>
          )}

          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {mode === "signup" && (
              <input
                value={form.name}
                onChange={set("name")}
                placeholder="Your Full Name"
                style={inputStyle}
              />
            )}
            {mode !== "otp" && (
              <input
                type="email"
                value={form.email}
                onChange={set("email")}
                placeholder="Email Address"
                style={inputStyle}
              />
            )}
            {mode === "otp" && (
              <input
                value={form.otp}
                onChange={set("otp")}
                placeholder="Enter 6-digit OTP"
                maxLength={6}
                style={{
                  ...inputStyle,
                  fontSize: 22,
                  letterSpacing: 8,
                  textAlign: "center",
                }}
              />
            )}

            <button
              onClick={handleSubmit}
              disabled={loading}
              style={{
                padding: 13,
                borderRadius: 10,
                border: "none",
                background: `linear-gradient(135deg, ${C.blue}, ${C.mid})`,
                color: "#fff",
                cursor: loading ? "not-allowed" : "pointer",
                fontSize: 15,
                fontWeight: 600,
                opacity: loading ? 0.7 : 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
              }}
            >
              {loading ? (
                <>
                  <RefreshCw size={16} style={{ animation: "spin 1s linear infinite" }} />{" "}
                  Processing…
                </>
              ) : mode === "otp" ? (
                "Verify & Enter"
              ) : mode === "login" ? (
                "Send OTP"
              ) : (
                "Create Account"
              )}
            </button>
          </div>

          <p style={{ textAlign: "center", marginTop: 20, fontSize: 14, color: C.gray500 }}>
            {mode === "login" ? "New here? " : "Already have an account? "}
            <button
              onClick={() => setMode(mode === "login" ? "signup" : "login")}
              style={{
                color: C.mid,
                fontWeight: 600,
                border: "none",
                background: "none",
                cursor: "pointer",
              }}
            >
              {mode === "login" ? "Create Account" : "Sign In"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
