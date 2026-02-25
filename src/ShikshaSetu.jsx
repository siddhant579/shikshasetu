import { useState, useEffect, useRef, useCallback } from "react";
import {
  BookOpen, FileText, Download, Plus, Trash2, Eye, Settings,
  LogOut, Star, Crown, Zap, Check, X, ChevronRight, Upload,
  Image, Grid, User, BarChart2, Library, Edit3, Lock, Unlock,
  Menu, Bell, Search, Moon, Sun, Copy, AlertCircle, ChevronDown,
  Layers, Type, AlignLeft, Hash, ToggleLeft, List, ArrowLeft,
  Save, Share2, Printer, Maximize2, GripVertical, Sparkles,
  Shield, CreditCard, Phone, QrCode, RefreshCw, Info, Atom,
  FlaskConical, Calculator, Trophy, Clock, Users, TrendingUp,
  Wand2, ScanText, Presentation, FileCode2, Camera, Braces,
  ChevronUp, Play, Loader, CheckCircle2
} from "lucide-react";

// ─── KaTeX via CDN ────────────────────────────────────────────────────────────
const KATEX_CSS = "https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/katex.min.css";
const KATEX_JS = "https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/katex.min.js";

function useKaTeX() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    if (window.katex) { setLoaded(true); return; }
    const link = document.createElement("link");
    link.rel = "stylesheet"; link.href = KATEX_CSS;
    document.head.appendChild(link);
    const script = document.createElement("script");
    script.src = KATEX_JS;
    script.onload = () => setLoaded(true);
    document.head.appendChild(script);
  }, []);
  return loaded;
}

function MathText({ text, block = false }) {
  const katexLoaded = useKaTeX();
  const ref = useRef(null);
  useEffect(() => {
    if (!katexLoaded || !ref.current || !text) return;
    const el = ref.current;
    el.innerHTML = "";
    const parts = text.split(/(\$\$[\s\S]*?\$\$|\$[^$\n]+?\$)/g);
    parts.forEach(part => {
      if (part.startsWith("$$") && part.endsWith("$$")) {
        const span = document.createElement("span");
        try { window.katex.render(part.slice(2,-2), span, { displayMode: true, throwOnError: false }); }
        catch { span.textContent = part; }
        el.appendChild(span);
      } else if (part.startsWith("$") && part.endsWith("$") && part.length > 2) {
        const span = document.createElement("span");
        try { window.katex.render(part.slice(1,-1), span, { displayMode: false, throwOnError: false }); }
        catch { span.textContent = part; }
        el.appendChild(span);
      } else {
        el.appendChild(document.createTextNode(part));
      }
    });
  }, [text, katexLoaded]);
  return <span ref={ref} className={block ? "block" : "inline"}>{text}</span>;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────
const TEMPLATES = [
  { id: 1, name: "CBSE Board Style", icon: "📋", desc: "Standard CBSE format with sections A, B, C", color: "#1a365d", accent: "#2b6cb0", pro: false },
  { id: 2, name: "JEE Mock Test", icon: "🎯", desc: "4 sections, negative marking, 3hr format", color: "#742a2a", accent: "#c53030", pro: false },
  { id: 3, name: "Weekly Class Test", icon: "📝", desc: "Quick 30-min MCQ focused test", color: "#276749", accent: "#38a169", pro: false },
  { id: 4, name: "NEET Biology Style", icon: "🧬", desc: "Medical entrance style with diagrams", color: "#553c9a", accent: "#805ad5", pro: false },
  { id: 5, name: "Colorful Kid-Friendly", icon: "🌈", desc: "Bright colors for junior classes", color: "#c05621", accent: "#ed8936", pro: false },
  { id: 6, name: "Formal Collegiate", icon: "🏛️", desc: "University exam formal format", color: "#2d3748", accent: "#4a5568", pro: false },
  { id: 7, name: "Half-Yearly Exam", icon: "📅", desc: "Comprehensive term-end format", color: "#234e52", accent: "#319795", pro: true },
  { id: 8, name: "Assignment Sheet", icon: "📄", desc: "Homework & assignment template", color: "#44337a", accent: "#6b46c1", pro: true },
  { id: 9, name: "Practice Worksheet", icon: "✏️", desc: "Drill practice with answer spaces", color: "#2c5282", accent: "#3182ce", pro: true },
  { id: 10, name: "Olympiad Format", icon: "🏆", desc: "Competition-style MCQ layout", color: "#744210", accent: "#d69e2e", pro: true },
  { id: 11, name: "Pro Custom Canvas", icon: "🎨", desc: "Full drag-and-drop customization", color: "#1a202c", accent: "#718096", pro: true, custom: true },
];

const SAMPLE_QUESTIONS = [
  { id: 1, type: "mcq", text: "A particle moves with velocity $v = 3t^2 - 2t + 1$ m/s. Find the acceleration at $t = 2$ s.", marks: 2, options: ["10 m/s²", "11 m/s²", "12 m/s²", "13 m/s²"], answer: "a", image: null },
  { id: 2, type: "subjective", text: "Derive the expression for electric field intensity due to an infinite line charge. $$E = \\frac{\\lambda}{2\\pi\\epsilon_0 r}$$", marks: 5, image: null },
  { id: 3, type: "truefalse", text: "The work done by a conservative force in a closed loop is always zero.", marks: 1, answer: "true", image: null },
];

const MOCK_PAPERS = [
  { id: 1, title: "Physics Unit Test - Class 12", subject: "Physics", date: "2025-01-15", questions: 25, template: "JEE Mock Test", downloads: 3 },
  { id: 2, title: "Chemistry Chapter 6 Test", subject: "Chemistry", date: "2025-01-20", questions: 20, template: "Weekly Class Test", downloads: 1 },
  { id: 3, title: "Math Annual Exam Paper", subject: "Mathematics", date: "2025-01-25", questions: 30, template: "CBSE Board Style", downloads: 0 },
];

// ─── Color Palette ─────────────────────────────────────────────────────────
const C = {
  navy: "#0f2347", blue: "#1a365d", mid: "#2b6cb0", light: "#4299e1",
  sky: "#ebf8ff", white: "#ffffff", gray50: "#f8fafc", gray100: "#f1f5f9",
  gray200: "#e2e8f0", gray300: "#cbd5e0", gray400: "#94a3b8",
  gray500: "#64748b", gray600: "#475569", gray700: "#334155",
  gray800: "#1e293b", gray900: "#0f172a", accent: "#f6ad55",
  green: "#38a169", red: "#e53e3e", purple: "#805ad5"
};

// ─── Inject Global CSS ─────────────────────────────────────────────────────
const globalCSS = `
  @import url('https://fonts.googleapis.com/css2?family=Crimson+Pro:ital,wght@0,400;0,600;0,700;1,400&family=DM+Sans:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');
  *{box-sizing:border-box;margin:0;padding:0;}
  body{font-family:'DM Sans',sans-serif;background:#f0f4f8;color:#1e293b;}
  ::-webkit-scrollbar{width:6px;height:6px;}
  ::-webkit-scrollbar-track{background:#f1f5f9;}
  ::-webkit-scrollbar-thumb{background:#cbd5e0;border-radius:3px;}
  ::-webkit-scrollbar-thumb:hover{background:#94a3b8;}
  .ss-fade-in{animation:ssfi .35s ease both;}
  @keyframes ssfi{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
  .ss-slide-in{animation:sssl .3s ease both;}
  @keyframes sssl{from{opacity:0;transform:translateX(-20px)}to{opacity:1;transform:none}}
  .ss-pulse{animation:sspulse 2s ease-in-out infinite;}
  @keyframes sspulse{0%,100%{opacity:1}50%{opacity:.6}}
  .paper-preview{font-family:'Crimson Pro',serif;}
  .katex-display{overflow-x:auto;overflow-y:hidden;padding:.5em 0;}
`;

function injectCSS() {
  if (document.getElementById("ss-global")) return;
  const s = document.createElement("style");
  s.id = "ss-global"; s.textContent = globalCSS;
  document.head.appendChild(s);
}

// ─── Main App ─────────────────────────────────────────────────────────────
export default function ShikshaSetu() {
  injectCSS();
  const [page, setPage] = useState("landing"); // landing | auth | dashboard | editor | templates | pricing | aitools
  const [user, setUser] = useState(null);
  const [credits, setCredits] = useState(3);
  const [isPro, setIsPro] = useState(false);
  const [showPaywall, setShowPaywall] = useState(false);
  const [showPricing, setShowPricing] = useState(false);
  const [papers, setPapers] = useState(MOCK_PAPERS);
  const [editingPaper, setEditingPaper] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  const handleAuth = (userData) => {
    setUser(userData);
    setPage("dashboard");
  };

  const handleDownload = () => {
    if (!isPro && credits <= 0) { setShowPaywall(true); return; }
    if (!isPro) setCredits(c => c - 1);
    // Simulate download
    alert("✅ PDF Downloaded Successfully! (Simulated)");
  };

  const handleNewPaper = (template = null) => {
    setEditingPaper({ template, questions: SAMPLE_QUESTIONS, meta: { institute: "", teacher: "", subject: "Physics", class: "12", marks: 100, duration: "3 Hours" } });
    setPage("editor");
  };

  if (page === "landing") return <Landing onGetStarted={() => setPage("auth")} />;
  if (page === "auth") return <Auth onAuth={handleAuth} onBack={() => setPage("landing")} />;

  return (
    <div style={{ display: "flex", height: "100vh", overflow: "hidden", background: C.gray50 }}>
      {/* Sidebar */}
      <Sidebar open={sidebarOpen} page={page} setPage={setPage} user={user} credits={credits} isPro={isPro}
        onLogout={() => { setUser(null); setPage("landing"); }}
        onNewPaper={() => handleNewPaper()} setShowPricing={setShowPricing} />
      
      {/* Main */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <Topbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} page={page}
          darkMode={darkMode} setDarkMode={setDarkMode} user={user} credits={credits} isPro={isPro}
          setShowPricing={setShowPricing} onNewPaper={() => handleNewPaper()} />
        
        <div style={{ flex: 1, overflow: "auto" }}>
          {page === "dashboard" && <Dashboard papers={papers} credits={credits} isPro={isPro}
            onNewPaper={handleNewPaper} setPage={setPage} onEdit={(p) => { setEditingPaper(p); setPage("editor"); }} />}
          {page === "editor" && <Editor paper={editingPaper} onDownload={handleDownload}
            credits={credits} isPro={isPro} setShowPaywall={setShowPaywall} onBack={() => setPage("dashboard")} />}
          {page === "templates" && <Templates onUse={(t) => handleNewPaper(t)} isPro={isPro} setShowPricing={setShowPricing} />}
          {page === "pricing" && <PricingPage onUpgrade={() => { setIsPro(true); setPage("dashboard"); }} />}
          {page === "library" && <Library papers={papers} onEdit={(p) => { setEditingPaper(p); setPage("editor"); }} />}
          {page === "aitools" && <AIToolsPage isPro={isPro} setShowPricing={setShowPricing} />}
        </div>
      </div>

      {showPaywall && <PaywallModal credits={credits} onUpgrade={() => { setShowPaywall(false); setPage("pricing"); }} onClose={() => setShowPaywall(false)} />}
      {showPricing && <PricingModal onUpgrade={() => { setIsPro(true); setShowPricing(false); }} onClose={() => setShowPricing(false)} />}
    </div>
  );
}

// ─── Landing Page ─────────────────────────────────────────────────────────
function Landing({ onGetStarted }) {
  return (
    <div style={{ minHeight: "100vh", background: `linear-gradient(135deg, ${C.navy} 0%, ${C.blue} 50%, #1e4080 100%)`, position: "relative", overflow: "hidden" }}>
      {/* Decorative bg */}
      <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle at 20% 50%, rgba(66,153,225,0.15) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(246,173,85,0.1) 0%, transparent 40%)", pointerEvents: "none" }} />
      
      {/* Nav */}
      <nav style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 48px", borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 40, height: 40, background: "linear-gradient(135deg, #f6ad55, #ed8936)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <BookOpen size={22} color="#fff" />
          </div>
          <div>
            <div style={{ fontFamily: "'Crimson Pro',serif", fontWeight: 700, fontSize: 22, color: "#fff", lineHeight: 1 }}>ShikshaSetu</div>
            <div style={{ fontSize: 10, color: "rgba(255,255,255,0.5)", letterSpacing: 2, textTransform: "uppercase" }}>Question Paper Builder</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          <button onClick={onGetStarted} style={{ padding: "8px 20px", borderRadius: 8, border: "1px solid rgba(255,255,255,0.3)", background: "transparent", color: "#fff", cursor: "pointer", fontSize: 14 }}>Sign In</button>
          <button onClick={onGetStarted} style={{ padding: "8px 24px", borderRadius: 8, border: "none", background: "linear-gradient(135deg,#f6ad55,#ed8936)", color: "#fff", cursor: "pointer", fontSize: 14, fontWeight: 600 }}>Get Started Free</button>
        </div>
      </nav>

      {/* Hero */}
      <div style={{ maxWidth: 900, margin: "0 auto", padding: "80px 48px", textAlign: "center" }} className="ss-fade-in">
        <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(246,173,85,0.15)", border: "1px solid rgba(246,173,85,0.4)", borderRadius: 100, padding: "6px 16px", marginBottom: 24 }}>
          <Sparkles size={14} color="#f6ad55" />
          <span style={{ color: "#f6ad55", fontSize: 13, fontWeight: 500 }}>India's First AI-Powered Question Paper Builder</span>
        </div>
        <h1 style={{ fontFamily: "'Crimson Pro',serif", fontSize: "clamp(2.5rem,6vw,4.5rem)", fontWeight: 700, color: "#fff", lineHeight: 1.15, marginBottom: 20 }}>
          Create Perfect Question Papers<br />
          <span style={{ color: "#f6ad55" }}>in Minutes, Not Hours</span>
        </h1>
        <p style={{ fontSize: 18, color: "rgba(255,255,255,0.7)", maxWidth: 600, margin: "0 auto 40px", lineHeight: 1.7 }}>
          Professional LaTeX-powered question papers for Physics, Chemistry & Math. 11 templates, live preview, one-click PDF export.
        </p>
        <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
          <button onClick={onGetStarted} style={{ padding: "14px 36px", borderRadius: 12, border: "none", background: "linear-gradient(135deg,#f6ad55,#ed8936)", color: "#fff", cursor: "pointer", fontSize: 16, fontWeight: 700, boxShadow: "0 8px 32px rgba(246,173,85,0.4)" }}>
            Start Free — 3 Papers on Us →
          </button>
          <button onClick={onGetStarted} style={{ padding: "14px 36px", borderRadius: 12, border: "1px solid rgba(255,255,255,0.3)", background: "rgba(255,255,255,0.08)", color: "#fff", cursor: "pointer", fontSize: 16, backdropFilter: "blur(10px)" }}>
            View Templates
          </button>
        </div>

        {/* Stats */}
        <div style={{ display: "flex", gap: 40, justifyContent: "center", marginTop: 64, flexWrap: "wrap" }}>
          {[["10,000+","Teachers"],["50,000+","Papers Created"],["11","Templates"],["₹200/mo","Only"]].map(([n, l]) => (
            <div key={l} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 28, fontWeight: 700, color: "#f6ad55", fontFamily: "'Crimson Pro',serif" }}>{n}</div>
              <div style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", marginTop: 4 }}>{l}</div>
            </div>
          ))}
        </div>

        {/* Feature Pills */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center", marginTop: 48 }}>
          {["LaTeX Math Rendering","Live PDF Preview","11 Templates","MCQ + Subjective","Image Upload","Google Login"].map(f => (
            <span key={f} style={{ padding: "6px 14px", borderRadius: 100, background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)", color: "rgba(255,255,255,0.7)", fontSize: 13 }}>
              <Check size={12} style={{ marginRight: 6, verticalAlign: "middle" }} />{f}
            </span>
          ))}
        </div>
      </div>

      {/* Preview Card */}
      <div style={{ maxWidth: 800, margin: "0 auto 80px", padding: "0 48px" }}>
        <div style={{ background: "rgba(255,255,255,0.05)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 20, padding: 24 }}>
          <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
            {["#ff5f57","#febc2e","#28c840"].map(c => <div key={c} style={{ width: 12, height: 12, borderRadius: "50%", background: c }} />)}
          </div>
          <div style={{ background: "#fff", borderRadius: 12, padding: 20, fontFamily: "'Crimson Pro',serif", color: "#1e293b" }}>
            <div style={{ textAlign: "center", borderBottom: "2px solid #1a365d", paddingBottom: 12, marginBottom: 16 }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#1a365d" }}>DELHI PUBLIC SCHOOL</div>
              <div style={{ fontSize: 12, color: "#64748b" }}>Physics Unit Test — Class XII | Max Marks: 70 | Time: 3 Hours</div>
            </div>
            <div style={{ fontSize: 13, color: "#334155", lineHeight: 1.8 }}>
              <strong>Q1.</strong> A particle moves along x-axis with velocity v = <span style={{ fontStyle: "italic" }}>3t² − 2t + 1</span> m/s.
              Find acceleration at t = 2s. <span style={{ color: "#94a3b8", fontSize: 11 }}>[2 marks]</span>
              <div style={{ marginTop: 8, color: "#94a3b8", fontSize: 11, fontFamily: "'DM Sans',sans-serif" }}>
                ✦ LaTeX renders beautifully • Live preview • Export to PDF
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Auth ─────────────────────────────────────────────────────────────────
function Auth({ onAuth, onBack }) {
  const [mode, setMode] = useState("login"); // login | signup | otp
  const [form, setForm] = useState({ email: "", name: "", otp: "" });
  const [loading, setLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);

  const handleSubmit = () => {
    setLoading(true);
    setTimeout(() => {
      if (mode === "login" || mode === "signup") {
        setOtpSent(true); setMode("otp"); setLoading(false);
      } else {
        onAuth({ name: form.name || "Teacher", email: form.email, avatar: form.name?.[0]?.toUpperCase() || "T" });
        setLoading(false);
      }
    }, 1200);
  };

  const handleGoogle = () => {
    setLoading(true);
    setTimeout(() => onAuth({ name: "Rajesh Kumar", email: "rajesh@gmail.com", avatar: "R" }), 1000);
  };

  return (
    <div style={{ minHeight: "100vh", display: "grid", gridTemplateColumns: "1fr 1fr", background: C.gray50 }}>
      {/* Left Panel */}
      <div style={{ background: `linear-gradient(135deg, ${C.navy} 0%, ${C.blue} 100%)`, padding: 48, display: "flex", flexDirection: "column", justifyContent: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -80, right: -80, width: 300, height: 300, borderRadius: "50%", background: "rgba(66,153,225,0.1)" }} />
        <button onClick={onBack} style={{ position: "absolute", top: 24, left: 24, background: "rgba(255,255,255,0.1)", border: "none", color: "#fff", padding: "6px 14px", borderRadius: 8, cursor: "pointer", fontSize: 13, display: "flex", alignItems: "center", gap: 6 }}>
          <ArrowLeft size={14} /> Back
        </button>
        <div style={{ position: "relative" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 48 }}>
            <div style={{ width: 48, height: 48, background: "linear-gradient(135deg,#f6ad55,#ed8936)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <BookOpen size={26} color="#fff" />
            </div>
            <div>
              <div style={{ fontFamily: "'Crimson Pro',serif", fontWeight: 700, fontSize: 26, color: "#fff" }}>ShikshaSetu</div>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.5)", letterSpacing: 2 }}>QUESTION PAPER BUILDER</div>
            </div>
          </div>
          <h2 style={{ fontFamily: "'Crimson Pro',serif", fontSize: 36, fontWeight: 700, color: "#fff", marginBottom: 16, lineHeight: 1.2 }}>
            Build. Preview.<br />Export. Teach.
          </h2>
          <p style={{ color: "rgba(255,255,255,0.65)", lineHeight: 1.7, marginBottom: 40, fontSize: 15 }}>
            Join 10,000+ Indian teachers creating professional question papers with LaTeX rendering and beautiful templates.
          </p>
          {[["3 Free Downloads", "No credit card needed"],["LaTeX + KaTeX Engine","Perfect math rendering"],["11 Templates","CBSE, JEE, NEET & more"]].map(([t, d]) => (
            <div key={t} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
              <div style={{ width: 28, height: 28, borderRadius: 8, background: "rgba(246,173,85,0.2)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Check size={14} color="#f6ad55" />
              </div>
              <div>
                <div style={{ color: "#fff", fontSize: 14, fontWeight: 500 }}>{t}</div>
                <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 12 }}>{d}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right Panel */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: 48 }}>
        <div style={{ width: "100%", maxWidth: 420 }} className="ss-fade-in">
          <h3 style={{ fontFamily: "'Crimson Pro',serif", fontSize: 28, fontWeight: 700, color: C.gray800, marginBottom: 6 }}>
            {mode === "otp" ? "Enter OTP" : mode === "login" ? "Welcome Back" : "Create Account"}
          </h3>
          <p style={{ color: C.gray500, fontSize: 14, marginBottom: 32 }}>
            {mode === "otp" ? `OTP sent to ${form.email}` : mode === "login" ? "Sign in to your ShikshaSetu account" : "Start your free account today"}
          </p>

          {mode !== "otp" && (
            <>
              <button onClick={handleGoogle} disabled={loading} style={{ width: "100%", padding: "12px", borderRadius: 10, border: `1px solid ${C.gray200}`, background: "#fff", cursor: "pointer", fontSize: 15, fontWeight: 500, display: "flex", alignItems: "center", justifyContent: "center", gap: 10, color: C.gray700, marginBottom: 20, transition: "all .2s" }}>
                <svg width="18" height="18" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.6 20.1H24v7.8h11.3c-1.6 5.6-6.9 9.6-13.3 9.6-7.7 0-14-6.3-14-14S14.3 9.5 22 9.5c3.4 0 6.5 1.2 8.9 3.2l5.8-5.8C32.8 4.1 27.7 2 22 2 9.9 2 0 11.9 0 24s9.9 22 22 22c11.6 0 21.4-8.2 21.4-22 0-1.3-.1-2.6-.3-3.9z"/><path fill="#FF3D00" d="M6.3 14.7l6.7 4.9C14.8 15.1 18.1 12.5 22 12.5c3.4 0 6.5 1.2 8.9 3.2l5.8-5.8C32.8 4.1 27.7 2 22 2 15.1 2 9.2 5.5 6.3 14.7z"/><path fill="#4CAF50" d="M22 46c5.5 0 10.5-1.9 14.4-5.2l-6.7-5.4C27.5 37 24.8 38 22 38c-6.2 0-11.5-3.9-13.2-9.4l-6.7 5.2C5.7 42.3 13.2 46 22 46z"/><path fill="#1976D2" d="M43.6 20.1H24v7.8h11.3c-.8 2.8-2.7 5.2-5.2 6.8l6.7 5.4C40.7 36.4 44 30.7 44 24c0-1.3-.1-2.6-.4-3.9z"/></svg>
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
              <input value={form.name} onChange={e => setForm(f => ({...f, name: e.target.value}))}
                placeholder="Your Full Name" style={inputStyle} />
            )}
            {mode !== "otp" && (
              <input type="email" value={form.email} onChange={e => setForm(f => ({...f, email: e.target.value}))}
                placeholder="Email Address" style={inputStyle} />
            )}
            {mode === "otp" && (
              <input value={form.otp} onChange={e => setForm(f => ({...f, otp: e.target.value}))}
                placeholder="Enter 6-digit OTP" style={{ ...inputStyle, fontSize: 22, letterSpacing: 8, textAlign: "center" }} maxLength={6} />
            )}
            <button onClick={handleSubmit} disabled={loading} style={{ padding: "13px", borderRadius: 10, border: "none", background: `linear-gradient(135deg, ${C.blue}, ${C.mid})`, color: "#fff", cursor: "pointer", fontSize: 15, fontWeight: 600, opacity: loading ? 0.7 : 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
              {loading ? <><RefreshCw size={16} style={{ animation: "spin 1s linear infinite" }} /> Processing...</> :
                mode === "otp" ? "Verify & Enter" : mode === "login" ? "Send OTP" : "Create Account"}
            </button>
          </div>

          <p style={{ textAlign: "center", marginTop: 20, fontSize: 14, color: C.gray500 }}>
            {mode === "login" ? "New here? " : "Already have an account? "}
            <button onClick={() => setMode(mode === "login" ? "signup" : "login")} style={{ color: C.mid, fontWeight: 600, border: "none", background: "none", cursor: "pointer" }}>
              {mode === "login" ? "Create Account" : "Sign In"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

const inputStyle = { padding: "12px 16px", borderRadius: 10, border: `1.5px solid ${C.gray200}`, fontSize: 15, width: "100%", outline: "none", color: C.gray800, fontFamily: "'DM Sans',sans-serif", transition: "border-color .2s", background: "#fff" };

// ─── Sidebar ─────────────────────────────────────────────────────────────
function Sidebar({ open, page, setPage, user, credits, isPro, onLogout, onNewPaper, setShowPricing }) {
  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: Grid },
    { id: "editor", label: "New Paper", icon: Plus, action: onNewPaper },
    { id: "templates", label: "Templates", icon: Layers },
    { id: "library", label: "My Library", icon: Library },
    { id: "aitools", label: "AI Tools", icon: Wand2 },
    { id: "pricing", label: "Pricing", icon: Crown },
  ];

  return (
    <div style={{ width: open ? 240 : 64, background: C.blue, display: "flex", flexDirection: "column", transition: "width .3s ease", overflow: "hidden", flexShrink: 0, zIndex: 10 }}>
      {/* Logo */}
      <div style={{ padding: open ? "20px 20px 16px" : "20px 16px 16px", borderBottom: "1px solid rgba(255,255,255,0.1)", display: "flex", alignItems: "center", gap: 10, overflow: "hidden" }}>
        <div style={{ width: 36, height: 36, background: "linear-gradient(135deg,#f6ad55,#ed8936)", borderRadius: 9, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <BookOpen size={18} color="#fff" />
        </div>
        {open && <div style={{ overflow: "hidden" }}>
          <div style={{ fontFamily: "'Crimson Pro',serif", fontWeight: 700, fontSize: 17, color: "#fff", whiteSpace: "nowrap" }}>ShikshaSetu</div>
          <div style={{ fontSize: 9, color: "rgba(255,255,255,0.4)", letterSpacing: 1.5, whiteSpace: "nowrap" }}>PAPER BUILDER</div>
        </div>}
      </div>

      {/* Credits Badge */}
      {open && (
        <div style={{ margin: "14px 14px 4px", background: isPro ? "rgba(246,173,85,0.2)" : "rgba(255,255,255,0.08)", border: `1px solid ${isPro ? "rgba(246,173,85,0.4)" : "rgba(255,255,255,0.15)"}`, borderRadius: 10, padding: "10px 14px" }}>
          {isPro ? (
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <Crown size={15} color="#f6ad55" />
              <div>
                <div style={{ fontSize: 12, fontWeight: 600, color: "#f6ad55" }}>Pro Member</div>
                <div style={{ fontSize: 11, color: "rgba(255,255,255,0.5)" }}>Unlimited Downloads</div>
              </div>
            </div>
          ) : (
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                <span style={{ fontSize: 12, color: "rgba(255,255,255,0.7)" }}>Free Credits</span>
                <span style={{ fontSize: 13, fontWeight: 700, color: credits > 0 ? "#f6ad55" : C.red }}>{credits}/3</span>
              </div>
              <div style={{ height: 4, borderRadius: 2, background: "rgba(255,255,255,0.15)", overflow: "hidden" }}>
                <div style={{ height: "100%", width: `${(credits/3)*100}%`, background: credits > 0 ? "linear-gradient(90deg,#f6ad55,#ed8936)" : C.red, borderRadius: 2, transition: "width .5s" }} />
              </div>
              <button onClick={() => setShowPricing(true)} style={{ marginTop: 8, width: "100%", padding: "5px", borderRadius: 6, border: "none", background: "rgba(246,173,85,0.25)", color: "#f6ad55", cursor: "pointer", fontSize: 11, fontWeight: 600 }}>
                Upgrade — ₹200/mo
              </button>
            </div>
          )}
        </div>
      )}

      {/* Nav */}
      <nav style={{ flex: 1, padding: "8px 10px", display: "flex", flexDirection: "column", gap: 2 }}>
        {navItems.map(({ id, label, icon: Icon, action }) => {
          const active = page === id;
          return (
            <button key={id} onClick={action || (() => setPage(id))}
              style={{ display: "flex", alignItems: "center", gap: 12, padding: open ? "10px 12px" : "10px", borderRadius: 8, border: "none", cursor: "pointer", background: active ? "rgba(255,255,255,0.15)" : "transparent", color: active ? "#fff" : "rgba(255,255,255,0.6)", transition: "all .2s", width: "100%", justifyContent: open ? "flex-start" : "center", textAlign: "left", position: "relative" }}
              title={!open ? label : ""}>
              <Icon size={17} />
              {open && <span style={{ fontSize: 14, fontWeight: active ? 600 : 400, whiteSpace: "nowrap" }}>{label}</span>}
              {id === "editor" && open && <div style={{ marginLeft: "auto", width: 18, height: 18, borderRadius: 5, background: "rgba(255,255,255,0.15)", display: "flex", alignItems: "center", justifyContent: "center" }}><Plus size={11} color="#fff" /></div>}
            </button>
          );
        })}
      </nav>

      {/* User */}
      <div style={{ padding: "12px 10px", borderTop: "1px solid rgba(255,255,255,0.1)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 12px", borderRadius: 8 }}>
          <div style={{ width: 32, height: 32, borderRadius: "50%", background: "linear-gradient(135deg,#f6ad55,#ed8936)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, color: "#fff", fontSize: 13, flexShrink: 0 }}>
            {user?.avatar || "T"}
          </div>
          {open && <div style={{ flex: 1, overflow: "hidden" }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#fff", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{user?.name}</div>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{user?.email}</div>
          </div>}
          {open && <button onClick={onLogout} style={{ background: "none", border: "none", cursor: "pointer", color: "rgba(255,255,255,0.4)", padding: 4 }} title="Logout"><LogOut size={14} /></button>}
        </div>
      </div>
    </div>
  );
}

// ─── Topbar ───────────────────────────────────────────────────────────────
function Topbar({ sidebarOpen, setSidebarOpen, page, user, credits, isPro, setShowPricing, onNewPaper }) {
  const titles = { dashboard: "Dashboard", editor: "Paper Editor", templates: "Template Gallery", library: "My Library", pricing: "Pricing" };
  return (
    <div style={{ height: 60, background: "#fff", borderBottom: `1px solid ${C.gray200}`, display: "flex", alignItems: "center", padding: "0 20px", gap: 16, flexShrink: 0 }}>
      <button onClick={() => setSidebarOpen(o => !o)} style={{ background: "none", border: "none", cursor: "pointer", color: C.gray500, display: "flex" }}>
        <Menu size={20} />
      </button>
      <h2 style={{ fontSize: 17, fontWeight: 600, color: C.gray800 }}>{titles[page]}</h2>
      <div style={{ flex: 1 }} />
      {!isPro && (
        <button onClick={() => setShowPricing(true)} style={{ display: "flex", alignItems: "center", gap: 8, padding: "7px 16px", borderRadius: 8, border: "none", background: "linear-gradient(135deg,#f6ad55,#ed8936)", color: "#fff", cursor: "pointer", fontSize: 13, fontWeight: 600 }}>
          <Crown size={14} /> Upgrade to Pro
        </button>
      )}
      {page !== "editor" && (
        <button onClick={onNewPaper} style={{ display: "flex", alignItems: "center", gap: 8, padding: "7px 16px", borderRadius: 8, border: "none", background: C.blue, color: "#fff", cursor: "pointer", fontSize: 13, fontWeight: 600 }}>
          <Plus size={14} /> New Paper
        </button>
      )}
      <div style={{ width: 36, height: 36, borderRadius: "50%", background: "linear-gradient(135deg,#1a365d,#2b6cb0)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, color: "#fff", fontSize: 14, cursor: "pointer" }}>
        {user?.avatar}
      </div>
    </div>
  );
}

// ─── Dashboard ───────────────────────────────────────────────────────────
function Dashboard({ papers, credits, isPro, onNewPaper, setPage, onEdit }) {
  const stats = [
    { label: "Papers Created", value: papers.length, icon: FileText, color: C.blue },
    { label: "Credits Left", value: isPro ? "∞" : credits, icon: Zap, color: C.green },
    { label: "Total Downloads", value: papers.reduce((a,p) => a + p.downloads, 0), icon: Download, color: C.purple },
    { label: "Templates Used", value: 3, icon: Layers, color: "#ed8936" },
  ];

  return (
    <div style={{ padding: 28, maxWidth: 1100, margin: "0 auto" }} className="ss-fade-in">
      {/* Welcome */}
      <div style={{ background: `linear-gradient(135deg, ${C.blue} 0%, ${C.mid} 100%)`, borderRadius: 16, padding: 28, marginBottom: 24, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", right: -20, top: -20, width: 160, height: 160, borderRadius: "50%", background: "rgba(255,255,255,0.05)" }} />
        <div style={{ position: "absolute", right: 40, bottom: -40, width: 100, height: 100, borderRadius: "50%", background: "rgba(255,255,255,0.05)" }} />
        <h2 style={{ fontFamily: "'Crimson Pro',serif", fontSize: 26, fontWeight: 700, color: "#fff", marginBottom: 6 }}>
          Good morning! 🌅
        </h2>
        <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 14, marginBottom: 20 }}>
          Ready to create today's question paper? You have {isPro ? "unlimited" : `${credits} free`} download{credits !== 1 ? "s" : ""} remaining.
        </p>
        <div style={{ display: "flex", gap: 12 }}>
          <button onClick={() => onNewPaper()} style={{ padding: "10px 22px", borderRadius: 8, border: "none", background: "#fff", color: C.blue, cursor: "pointer", fontSize: 14, fontWeight: 700 }}>
            + Create New Paper
          </button>
          <button onClick={() => setPage("templates")} style={{ padding: "10px 22px", borderRadius: 8, border: "1px solid rgba(255,255,255,0.4)", background: "rgba(255,255,255,0.1)", color: "#fff", cursor: "pointer", fontSize: 14 }}>
            Browse Templates
          </button>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 28 }}>
        {stats.map(({ label, value, icon: Icon, color }) => (
          <div key={label} style={{ background: "#fff", borderRadius: 12, padding: 20, border: `1px solid ${C.gray200}` }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: color + "15", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon size={18} color={color} />
              </div>
            </div>
            <div style={{ fontSize: 28, fontWeight: 700, color: C.gray800, fontFamily: "'Crimson Pro',serif" }}>{value}</div>
            <div style={{ fontSize: 13, color: C.gray500, marginTop: 2 }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14, marginBottom: 28 }}>
        {[
          { icon: Atom, label: "Physics Paper", sub: "Mechanics, Optics, EMI...", color: "#2b6cb0", onClick: () => onNewPaper() },
          { icon: FlaskConical, label: "Chemistry Paper", sub: "Organic, Inorganic, Physical", color: "#276749", onClick: () => onNewPaper() },
          { icon: Calculator, label: "Mathematics Paper", sub: "Calculus, Algebra, Geometry", color: "#553c9a", onClick: () => onNewPaper() },
        ].map(({ icon: Icon, label, sub, color, onClick }) => (
          <button key={label} onClick={onClick} style={{ background: "#fff", border: `1px solid ${C.gray200}`, borderRadius: 12, padding: "18px 20px", cursor: "pointer", textAlign: "left", display: "flex", alignItems: "center", gap: 14, transition: "all .2s" }}>
            <div style={{ width: 44, height: 44, borderRadius: 11, background: color + "15", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <Icon size={22} color={color} />
            </div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 600, color: C.gray800, marginBottom: 3 }}>{label}</div>
              <div style={{ fontSize: 12, color: C.gray500 }}>{sub}</div>
            </div>
            <ChevronRight size={16} color={C.gray300} style={{ marginLeft: "auto" }} />
          </button>
        ))}
      </div>

      {/* Recent Papers */}
      <div style={{ background: "#fff", borderRadius: 16, border: `1px solid ${C.gray200}`, overflow: "hidden" }}>
        <div style={{ padding: "18px 20px", borderBottom: `1px solid ${C.gray100}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h3 style={{ fontSize: 16, fontWeight: 600, color: C.gray800 }}>Recent Papers</h3>
          <button onClick={() => setPage("library")} style={{ fontSize: 13, color: C.mid, border: "none", background: "none", cursor: "pointer" }}>View All →</button>
        </div>
        {papers.map((p, i) => (
          <div key={p.id} style={{ padding: "14px 20px", borderBottom: i < papers.length-1 ? `1px solid ${C.gray100}` : "none", display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 40, height: 40, borderRadius: 10, background: [C.blue, C.green, C.purple][i%3] + "15", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <FileText size={18} color={[C.blue, C.green, C.purple][i%3]} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 500, color: C.gray800 }}>{p.title}</div>
              <div style={{ fontSize: 12, color: C.gray500 }}>{p.subject} • {p.questions} questions • {p.date}</div>
            </div>
            <span style={{ fontSize: 11, padding: "3px 10px", borderRadius: 100, background: C.gray100, color: C.gray600 }}>{p.template}</span>
            <div style={{ display: "flex", gap: 8 }}>
              <button onClick={() => onEdit(p)} style={{ padding: "6px 12px", borderRadius: 7, border: `1px solid ${C.gray200}`, background: "#fff", cursor: "pointer", fontSize: 12, color: C.gray600, display: "flex", alignItems: "center", gap: 4 }}>
                <Edit3 size={12} /> Edit
              </button>
              <button style={{ padding: "6px 12px", borderRadius: 7, border: "none", background: C.blue, cursor: "pointer", fontSize: 12, color: "#fff", display: "flex", alignItems: "center", gap: 4 }}>
                <Download size={12} /> PDF
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Editor ───────────────────────────────────────────────────────────────
function Editor({ paper, onDownload, credits, isPro, setShowPaywall, onBack }) {
  const [meta, setMeta] = useState(paper?.meta || { institute: "Delhi Public School", teacher: "Mr. Rajesh Kumar", subject: "Physics", class: "12", marks: 70, duration: "3 Hours" });
  const [questions, setQuestions] = useState(paper?.questions || SAMPLE_QUESTIONS);
  const [selectedTemplate, setSelectedTemplate] = useState(TEMPLATES[0]);
  const [activeQ, setActiveQ] = useState(null);
  const [previewMode, setPreviewMode] = useState("split"); // split | preview | editor
  const katexLoaded = useKaTeX();

  const addQuestion = (type) => {
    const newQ = { id: Date.now(), type, text: "", marks: type === "mcq" ? 2 : type === "truefalse" ? 1 : 4, options: type === "mcq" ? ["Option A", "Option B", "Option C", "Option D"] : null, answer: null, image: null };
    setQuestions(q => [...q, newQ]);
    setActiveQ(newQ.id);
  };

  const updateQ = (id, updates) => setQuestions(qs => qs.map(q => q.id === id ? {...q, ...updates} : q));
  const deleteQ = (id) => setQuestions(qs => qs.filter(q => q.id !== id));

  const totalMarks = questions.reduce((a, q) => a + (q.marks || 0), 0);

  return (
    <div style={{ display: "flex", height: "100%", flexDirection: "column", background: C.gray50 }}>
      {/* Editor Toolbar */}
      <div style={{ padding: "10px 20px", background: "#fff", borderBottom: `1px solid ${C.gray200}`, display: "flex", alignItems: "center", gap: 12, flexShrink: 0, flexWrap: "wrap" }}>
        <button onClick={onBack} style={{ padding: "6px 12px", borderRadius: 7, border: `1px solid ${C.gray200}`, background: "#fff", cursor: "pointer", fontSize: 13, color: C.gray600, display: "flex", alignItems: "center", gap: 6 }}>
          <ArrowLeft size={14} /> Back
        </button>
        <div style={{ height: 20, width: 1, background: C.gray200 }} />
        <span style={{ fontSize: 13, color: C.gray500 }}>Template:</span>
        <select value={selectedTemplate.id} onChange={e => setSelectedTemplate(TEMPLATES.find(t => t.id === +e.target.value))}
          style={{ padding: "6px 10px", borderRadius: 7, border: `1px solid ${C.gray200}`, fontSize: 13, color: C.gray700, cursor: "pointer" }}>
          {TEMPLATES.map(t => <option key={t.id} value={t.id}>{t.name}{t.pro ? " 🔒" : ""}</option>)}
        </select>
        <div style={{ height: 20, width: 1, background: C.gray200 }} />
        <div style={{ display: "flex", borderRadius: 7, overflow: "hidden", border: `1px solid ${C.gray200}` }}>
          {["split","editor","preview"].map(m => (
            <button key={m} onClick={() => setPreviewMode(m)} style={{ padding: "6px 12px", fontSize: 12, border: "none", cursor: "pointer", background: previewMode === m ? C.blue : "#fff", color: previewMode === m ? "#fff" : C.gray600, textTransform: "capitalize" }}>{m}</button>
          ))}
        </div>
        <div style={{ flex: 1 }} />
        <span style={{ fontSize: 12, color: C.gray500 }}>{questions.length} Questions • {totalMarks} Marks</span>
        <button style={{ padding: "7px 14px", borderRadius: 7, border: `1px solid ${C.gray200}`, background: "#fff", cursor: "pointer", fontSize: 13, color: C.gray600, display: "flex", alignItems: "center", gap: 6 }}>
          <Save size={14} /> Save
        </button>
        <button onClick={!isPro && credits <= 0 ? () => setShowPaywall(true) : onDownload}
          style={{ padding: "7px 16px", borderRadius: 7, border: "none", background: !isPro && credits <= 0 ? C.gray400 : "linear-gradient(135deg,#1a365d,#2b6cb0)", color: "#fff", cursor: "pointer", fontSize: 13, fontWeight: 600, display: "flex", alignItems: "center", gap: 6 }}>
          {!isPro && credits <= 0 ? <><Lock size={14} /> Locked</> : <><Download size={14} /> Export PDF</>}
        </button>
      </div>

      {/* Editor Body */}
      <div style={{ flex: 1, display: "flex", overflow: "hidden", gap: 0 }}>
        {/* Left: Question Editor */}
        {(previewMode === "split" || previewMode === "editor") && (
          <div style={{ width: previewMode === "editor" ? "100%" : "50%", overflow: "auto", padding: 20, borderRight: previewMode !== "editor" ? `1px solid ${C.gray200}` : "none" }}>
            {/* Meta */}
            <div style={{ background: "#fff", borderRadius: 12, border: `1px solid ${C.gray200}`, padding: 20, marginBottom: 16 }}>
              <h4 style={{ fontSize: 14, fontWeight: 600, color: C.gray700, marginBottom: 14, display: "flex", alignItems: "center", gap: 8 }}>
                <Settings size={15} /> Paper Details
              </h4>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                {[["institute","Institute Name"],["teacher","Teacher Name"],["subject","Subject"],["class","Class"],["marks","Max Marks"],["duration","Duration"]].map(([k,l]) => (
                  <div key={k}>
                    <label style={{ fontSize: 11, color: C.gray500, display: "block", marginBottom: 4, textTransform: "uppercase", letterSpacing: 0.5 }}>{l}</label>
                    <input value={meta[k]} onChange={e => setMeta(m => ({...m, [k]: e.target.value}))}
                      style={{ ...inputStyle, padding: "8px 12px", fontSize: 13 }} />
                  </div>
                ))}
              </div>
            </div>

            {/* Add Question Buttons */}
            <div style={{ display: "flex", gap: 8, marginBottom: 14, flexWrap: "wrap" }}>
              <span style={{ fontSize: 12, color: C.gray500, alignSelf: "center" }}>Add:</span>
              {[["mcq","MCQ",List], ["subjective","Subjective",AlignLeft], ["truefalse","True/False",ToggleLeft]].map(([t, l, Icon]) => (
                <button key={t} onClick={() => addQuestion(t)} style={{ padding: "6px 12px", borderRadius: 7, border: `1px solid ${C.gray200}`, background: "#fff", cursor: "pointer", fontSize: 12, color: C.gray700, display: "flex", alignItems: "center", gap: 6 }}>
                  <Icon size={13} /> {l}
                </button>
              ))}
              <button style={{ padding: "6px 12px", borderRadius: 7, border: `1px solid ${C.gray200}`, background: "#fff", cursor: "pointer", fontSize: 12, color: C.gray700, display: "flex", alignItems: "center", gap: 6 }}>
                <Upload size={13} /> PDF Import
              </button>
            </div>

            {/* Questions */}
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {questions.map((q, i) => (
                <QuestionCard key={q.id} q={q} index={i} active={activeQ === q.id}
                  onFocus={() => setActiveQ(q.id)} onChange={updateQ} onDelete={deleteQ} />
              ))}
            </div>
          </div>
        )}

        {/* Right: PDF Preview */}
        {(previewMode === "split" || previewMode === "preview") && (
          <div style={{ width: previewMode === "preview" ? "100%" : "50%", overflow: "auto", background: C.gray100, padding: 20 }}>
            <div style={{ maxWidth: 680, margin: "0 auto" }}>
              <div style={{ fontSize: 11, color: C.gray500, textAlign: "center", marginBottom: 12, display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
                <Eye size={12} /> Live Preview — KaTeX Rendered
              </div>
              <PaperPreview meta={meta} questions={questions} template={selectedTemplate} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function QuestionCard({ q, index, active, onFocus, onChange, onDelete }) {
  const typeColors = { mcq: C.blue, subjective: C.green, truefalse: C.purple };
  const typeLabels = { mcq: "MCQ", subjective: "Subjective", truefalse: "True/False" };

  return (
    <div onClick={onFocus} style={{ background: "#fff", borderRadius: 12, border: `1.5px solid ${active ? C.mid : C.gray200}`, padding: 16, transition: "all .2s", boxShadow: active ? "0 0 0 3px rgba(43,108,176,0.1)" : "none" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
        <GripVertical size={14} color={C.gray400} style={{ cursor: "grab" }} />
        <span style={{ width: 22, height: 22, borderRadius: 6, background: typeColors[q.type] + "15", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, color: typeColors[q.type] }}>{index+1}</span>
        <span style={{ fontSize: 11, padding: "2px 8px", borderRadius: 100, background: typeColors[q.type] + "15", color: typeColors[q.type], fontWeight: 600 }}>{typeLabels[q.type]}</span>
        <div style={{ flex: 1 }} />
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <label style={{ fontSize: 11, color: C.gray500 }}>Marks:</label>
          <input type="number" value={q.marks} onChange={e => onChange(q.id, { marks: +e.target.value })}
            style={{ width: 44, padding: "3px 6px", borderRadius: 5, border: `1px solid ${C.gray200}`, fontSize: 12, textAlign: "center" }} />
        </div>
        <button onClick={() => onDelete(q.id)} style={{ background: "none", border: "none", cursor: "pointer", color: C.gray400, display: "flex" }}>
          <Trash2 size={14} />
        </button>
      </div>

      <textarea value={q.text} onChange={e => onChange(q.id, { text: e.target.value })}
        placeholder="Type question... Use $...$ for inline LaTeX or $$....$$ for display mode"
        style={{ width: "100%", padding: "8px 10px", borderRadius: 8, border: `1px solid ${C.gray200}`, fontSize: 13, color: C.gray700, minHeight: 72, resize: "vertical", fontFamily: "'JetBrains Mono',monospace", outline: "none" }} />

      {q.type === "mcq" && q.options && (
        <div style={{ marginTop: 10, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
          {q.options.map((opt, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ fontSize: 12, fontWeight: 600, color: C.gray500, width: 16 }}>{String.fromCharCode(65+i)}.</span>
              <input value={opt} onChange={e => { const opts = [...q.options]; opts[i] = e.target.value; onChange(q.id, { options: opts }); }}
                style={{ flex: 1, padding: "5px 8px", borderRadius: 6, border: `1px solid ${C.gray200}`, fontSize: 12 }} />
            </div>
          ))}
        </div>
      )}
      {q.type === "truefalse" && (
        <div style={{ marginTop: 10, display: "flex", gap: 10 }}>
          {["true","false"].map(v => (
            <button key={v} onClick={() => onChange(q.id, { answer: v })} style={{ padding: "5px 16px", borderRadius: 7, border: `1px solid ${q.answer === v ? C.purple : C.gray200}`, background: q.answer === v ? C.purple + "15" : "#fff", color: q.answer === v ? C.purple : C.gray600, cursor: "pointer", fontSize: 12, fontWeight: q.answer === v ? 600 : 400 }}>
              {v === "true" ? "✓ True" : "✗ False"}
            </button>
          ))}
        </div>
      )}

      {/* Image Upload */}
      <div style={{ marginTop: 10, display: "flex", alignItems: "center", gap: 8 }}>
        <button style={{ padding: "4px 10px", borderRadius: 6, border: `1px dashed ${C.gray300}`, background: "#fff", cursor: "pointer", fontSize: 11, color: C.gray500, display: "flex", alignItems: "center", gap: 4 }}>
          <Image size={11} /> Add Diagram
        </button>
      </div>
    </div>
  );
}

// ─── Paper Preview (PDF-like) ──────────────────────────────────────────────
function PaperPreview({ meta, questions, template }) {
  const totalMarks = questions.reduce((a, q) => a + (q.marks || 0), 0);
  const bg = "#fff";
  const accent = template.color;

  return (
    <div className="paper-preview" style={{ background: bg, boxShadow: "0 4px 40px rgba(0,0,0,0.12)", borderRadius: 4, overflow: "hidden", minHeight: 900 }}>
      {/* Header */}
      <div style={{ background: accent, padding: "20px 32px", textAlign: "center" }}>
        <div style={{ fontSize: 18, fontWeight: 700, color: "#fff", textTransform: "uppercase", letterSpacing: 2 }}>{meta.institute || "Institute Name"}</div>
        <div style={{ fontSize: 12, color: "rgba(255,255,255,0.8)", marginTop: 4, letterSpacing: 1 }}>QUESTION PAPER</div>
      </div>

      {/* Paper Info */}
      <div style={{ borderBottom: `2px solid ${accent}`, padding: "12px 32px", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8, background: accent + "08" }}>
        <div>
          <div style={{ fontSize: 13, fontWeight: 700, color: "#1e293b" }}>Subject: {meta.subject}</div>
          <div style={{ fontSize: 12, color: "#64748b" }}>Class: {meta.class} | Teacher: {meta.teacher}</div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: "#1e293b" }}>Max Marks: {totalMarks}</div>
          <div style={{ fontSize: 12, color: "#64748b" }}>Time: {meta.duration}</div>
        </div>
      </div>

      {/* Instructions */}
      <div style={{ padding: "10px 32px", borderBottom: `1px solid #e2e8f0`, background: "#fafafa" }}>
        <div style={{ fontSize: 11, color: "#64748b", fontStyle: "italic" }}>
          General Instructions: All questions are compulsory. Marks are indicated in brackets. Use of calculator is not permitted.
        </div>
      </div>

      {/* Questions */}
      <div style={{ padding: "20px 32px" }}>
        {questions.length === 0 ? (
          <div style={{ textAlign: "center", padding: "60px 20px", color: "#94a3b8", fontSize: 14 }}>
            Add questions to see the preview
          </div>
        ) : questions.map((q, i) => (
          <div key={q.id} style={{ marginBottom: 22, paddingBottom: 18, borderBottom: i < questions.length-1 ? "1px dashed #e2e8f0" : "none" }}>
            <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
              <span style={{ fontSize: 13, fontWeight: 700, color: accent, minWidth: 24 }}>Q{i+1}.</span>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: 16 }}>
                  <div style={{ fontSize: 13, color: "#1e293b", lineHeight: 1.7, flex: 1 }}>
                    <MathText text={q.text || "Question text here..."} />
                  </div>
                  <span style={{ fontSize: 11, color: "#94a3b8", whiteSpace: "nowrap" }}>[{q.marks} marks]</span>
                </div>
                {q.type === "mcq" && q.options && (
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4px 20px", marginTop: 8 }}>
                    {q.options.map((opt, j) => (
                      <div key={j} style={{ fontSize: 12, color: "#334155" }}>
                        ({String.fromCharCode(65+j)}) <MathText text={opt} />
                      </div>
                    ))}
                  </div>
                )}
                {q.type === "truefalse" && (
                  <div style={{ fontSize: 12, color: "#64748b", marginTop: 4 }}>(a) True &nbsp;&nbsp;&nbsp; (b) False</div>
                )}
                {q.type === "subjective" && (
                  <div style={{ marginTop: 10, border: "1px dashed #cbd5e0", borderRadius: 4, height: 60, background: "#fafafa" }} />
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div style={{ padding: "12px 32px", borderTop: `2px solid ${accent}`, background: accent + "08", textAlign: "center" }}>
        <div style={{ fontSize: 11, color: "#94a3b8" }}>— End of Paper — | Created with ShikshaSetu</div>
      </div>
    </div>
  );
}

// ─── Templates ───────────────────────────────────────────────────────────
function Templates({ onUse, isPro, setShowPricing }) {
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <div style={{ padding: 28, maxWidth: 1100, margin: "0 auto" }} className="ss-fade-in">
      <div style={{ marginBottom: 24 }}>
        <h2 style={{ fontSize: 22, fontWeight: 700, color: C.gray800, fontFamily: "'Crimson Pro',serif", marginBottom: 6 }}>Template Gallery</h2>
        <p style={{ fontSize: 14, color: C.gray500 }}>11 professional templates for every exam type. Pro templates require an active subscription.</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))", gap: 18 }}>
        {TEMPLATES.map(t => {
          const locked = t.pro && !isPro;
          return (
            <div key={t.id} onMouseEnter={() => setHoveredId(t.id)} onMouseLeave={() => setHoveredId(null)}
              style={{ background: "#fff", borderRadius: 14, border: `1px solid ${C.gray200}`, overflow: "hidden", transition: "all .25s", transform: hoveredId === t.id ? "translateY(-3px)" : "none", boxShadow: hoveredId === t.id ? "0 8px 30px rgba(0,0,0,0.1)" : "none" }}>
              {/* Preview */}
              <div style={{ height: 120, background: `linear-gradient(135deg, ${t.color} 0%, ${t.accent} 100%)`, position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ fontSize: 40 }}>{t.icon}</span>
                {locked && (
                  <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.4)", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 4 }}>
                    <Lock size={20} color="#fff" />
                    <span style={{ fontSize: 11, color: "#fff", fontWeight: 600 }}>Pro Only</span>
                  </div>
                )}
                {t.pro && !locked && <div style={{ position: "absolute", top: 10, right: 10 }}><Crown size={16} color="#f6ad55" /></div>}
                {t.custom && <div style={{ position: "absolute", bottom: 8, left: 8 }}><span style={{ fontSize: 10, padding: "2px 8px", borderRadius: 100, background: "rgba(255,255,255,0.2)", color: "#fff" }}>Fully Customizable</span></div>}
              </div>
              <div style={{ padding: 16 }}>
                <div style={{ fontSize: 15, fontWeight: 600, color: C.gray800, marginBottom: 5 }}>{t.name}</div>
                <div style={{ fontSize: 12, color: C.gray500, marginBottom: 14, lineHeight: 1.5 }}>{t.desc}</div>
                <button onClick={locked ? () => setShowPricing(true) : () => onUse(t)}
                  style={{ width: "100%", padding: "8px", borderRadius: 8, border: "none", background: locked ? C.gray100 : `linear-gradient(135deg, ${t.color}, ${t.accent})`, color: locked ? C.gray400 : "#fff", cursor: "pointer", fontSize: 13, fontWeight: 600, display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
                  {locked ? <><Lock size={13} /> Unlock with Pro</> : <>Use Template →</>}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Library ──────────────────────────────────────────────────────────────
function Library({ papers, onEdit }) {
  return (
    <div style={{ padding: 28, maxWidth: 1000, margin: "0 auto" }} className="ss-fade-in">
      <h2 style={{ fontSize: 22, fontWeight: 700, color: C.gray800, fontFamily: "'Crimson Pro',serif", marginBottom: 20 }}>My Paper Library</h2>
      {papers.length === 0 ? (
        <div style={{ textAlign: "center", padding: "80px 20px", color: C.gray400 }}>
          <Library size={48} style={{ margin: "0 auto 16px" }} />
          <div style={{ fontSize: 16 }}>No papers yet. Create your first paper!</div>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {papers.map((p, i) => (
            <div key={p.id} style={{ background: "#fff", borderRadius: 12, border: `1px solid ${C.gray200}`, padding: "18px 20px", display: "flex", alignItems: "center", gap: 16 }}>
              <div style={{ width: 48, height: 48, borderRadius: 12, background: [C.blue, C.green, C.purple][i%3] + "15", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <FileText size={22} color={[C.blue, C.green, C.purple][i%3]} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 15, fontWeight: 600, color: C.gray800, marginBottom: 4 }}>{p.title}</div>
                <div style={{ fontSize: 13, color: C.gray500 }}>{p.subject} • {p.questions} questions • Template: {p.template}</div>
                <div style={{ fontSize: 12, color: C.gray400, marginTop: 2 }}>Created: {p.date} • Downloaded: {p.downloads}x</div>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <button onClick={() => onEdit(p)} style={{ padding: "7px 14px", borderRadius: 8, border: `1px solid ${C.gray200}`, background: "#fff", cursor: "pointer", fontSize: 13, color: C.gray600, display: "flex", alignItems: "center", gap: 6 }}>
                  <Edit3 size={13} /> Edit
                </button>
                <button style={{ padding: "7px 14px", borderRadius: 8, border: "none", background: C.blue, cursor: "pointer", fontSize: 13, color: "#fff", display: "flex", alignItems: "center", gap: 6 }}>
                  <Download size={13} /> PDF
                </button>
                <button style={{ padding: "7px 14px", borderRadius: 8, border: `1px solid ${C.gray200}`, background: "#fff", cursor: "pointer", fontSize: 13, color: C.gray600, display: "flex", alignItems: "center", gap: 6 }}>
                  <Copy size={13} /> Duplicate
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Pricing Page ────────────────────────────────────────────────────────
function PricingPage({ onUpgrade }) {
  return (
    <div style={{ padding: 28, maxWidth: 900, margin: "0 auto" }} className="ss-fade-in">
      <div style={{ textAlign: "center", marginBottom: 40 }}>
        <h2 style={{ fontFamily: "'Crimson Pro',serif", fontSize: 34, fontWeight: 700, color: C.gray800, marginBottom: 10 }}>Simple, Honest Pricing</h2>
        <p style={{ fontSize: 15, color: C.gray500 }}>Start free, upgrade when you're ready. Cancel anytime.</p>
      </div>
      <PricingCards onUpgrade={onUpgrade} inline />
    </div>
  );
}

function PricingCards({ onUpgrade, inline }) {
  const [selected, setSelected] = useState("yearly");
  const [showPayment, setShowPayment] = useState(false);
  const [txnId, setTxnId] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const plans = [
    { id: "free", name: "Free", price: 0, period: "", features: ["3 PDF Downloads", "3 Templates", "Basic LaTeX Support", "No Image Upload"], cta: "Current Plan", disabled: true },
    { id: "monthly", name: "Monthly Pro", price: 200, period: "/month", features: ["Unlimited Downloads", "All 11 Templates", "Full LaTeX + KaTeX", "Image Upload", "PDF Import", "Priority Support"], cta: "Get Monthly Pro", color: C.blue },
    { id: "yearly", name: "Yearly Pro", price: 2000, period: "/year", badge: "Best Value", save: "₹400 savings", features: ["Unlimited Downloads", "All 11 Templates", "Full LaTeX + KaTeX", "Image Upload", "PDF Import", "Priority Support", "Early Access Features"], cta: "Get Yearly Pro", color: C.navy, featured: true },
  ];

  if (showPayment) {
    return (
      <div style={{ maxWidth: 480, margin: "0 auto" }}>
        <div style={{ background: "#fff", borderRadius: 16, border: `1px solid ${C.gray200}`, overflow: "hidden" }}>
          <div style={{ background: `linear-gradient(135deg, ${C.navy}, ${C.blue})`, padding: "20px 24px", color: "#fff" }}>
            <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 4 }}>Complete Your Payment</div>
            <div style={{ fontSize: 14, opacity: 0.8 }}>{selected === "monthly" ? "₹200 — Monthly Pro" : "₹2,000 — Yearly Pro"}</div>
          </div>
          <div style={{ padding: 24 }}>
            {/* QR Code Placeholder */}
            <div style={{ textAlign: "center", marginBottom: 20 }}>
              <div style={{ display: "inline-block", border: `4px solid ${C.gray800}`, borderRadius: 12, padding: 16, background: "#fff", boxShadow: "0 4px 20px rgba(0,0,0,0.1)" }}>
                <div style={{ width: 160, height: 160, background: C.gray100, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
                  {/* Simulated QR Code */}
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(8,1fr)", gap: 3, padding: 8 }}>
                    {Array.from({length:64}).map((_,i) => (
                      <div key={i} style={{ width: 14, height: 14, borderRadius: 2, background: Math.random() > 0.45 ? C.gray800 : "transparent" }} />
                    ))}
                  </div>
                  <div style={{ position: "absolute", width: 36, height: 36, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 8, boxShadow: "0 2px 8px rgba(0,0,0,0.15)" }}>
                    <BookOpen size={18} color={C.blue} />
                  </div>
                </div>
              </div>
              <div style={{ fontSize: 13, color: C.gray600, marginTop: 12 }}>Scan with GPay, PhonePe, or Paytm</div>
              <div style={{ fontSize: 16, fontWeight: 700, color: C.blue, marginTop: 6, letterSpacing: 1 }}>shikshasetu@upi</div>
              <div style={{ display: "flex", gap: 8, justifyContent: "center", marginTop: 8 }}>
                {["GPay", "PhonePe", "Paytm", "BHIM"].map(p => (
                  <span key={p} style={{ fontSize: 11, padding: "3px 10px", borderRadius: 100, background: C.gray100, color: C.gray600 }}>{p}</span>
                ))}
              </div>
            </div>

            <div style={{ borderTop: `1px solid ${C.gray100}`, paddingTop: 20 }}>
              <label style={{ fontSize: 13, fontWeight: 600, color: C.gray700, display: "block", marginBottom: 8 }}>
                Transaction ID / UTR Number
              </label>
              <input value={txnId} onChange={e => setTxnId(e.target.value)}
                placeholder="e.g. 407928374610293" style={{ ...inputStyle, marginBottom: 16 }} />
              {submitted ? (
                <div style={{ padding: 14, borderRadius: 10, background: C.green + "15", border: `1px solid ${C.green}`, textAlign: "center" }}>
                  <Check size={20} color={C.green} style={{ display: "block", margin: "0 auto 8px" }} />
                  <div style={{ fontSize: 14, fontWeight: 600, color: C.green }}>Payment Submitted!</div>
                  <div style={{ fontSize: 12, color: C.gray600, marginTop: 4 }}>We'll verify and activate your account within 2 hours.</div>
                  <button onClick={onUpgrade} style={{ marginTop: 12, padding: "8px 20px", borderRadius: 8, border: "none", background: C.green, color: "#fff", cursor: "pointer", fontSize: 13, fontWeight: 600 }}>
                    Continue (Demo)
                  </button>
                </div>
              ) : (
                <button onClick={() => txnId && setSubmitted(true)} disabled={!txnId}
                  style={{ width: "100%", padding: 13, borderRadius: 10, border: "none", background: txnId ? `linear-gradient(135deg,${C.navy},${C.blue})` : C.gray200, color: txnId ? "#fff" : C.gray400, cursor: txnId ? "pointer" : "not-allowed", fontSize: 15, fontWeight: 700 }}>
                  Submit Payment →
                </button>
              )}
            </div>
            <button onClick={() => setShowPayment(false)} style={{ width: "100%", padding: "8px", marginTop: 10, border: "none", background: "none", cursor: "pointer", fontSize: 13, color: C.gray500 }}>
              ← Back to Plans
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 18, maxWidth: 860, margin: "0 auto" }}>
        {plans.map(plan => (
          <div key={plan.id} style={{ background: "#fff", borderRadius: 16, border: plan.featured ? `2px solid ${C.blue}` : `1px solid ${C.gray200}`, padding: 24, position: "relative", boxShadow: plan.featured ? "0 8px 40px rgba(26,54,93,0.12)" : "none" }}>
            {plan.badge && <div style={{ position: "absolute", top: -12, left: "50%", transform: "translateX(-50%)", background: "linear-gradient(135deg,#f6ad55,#ed8936)", color: "#fff", fontSize: 11, fontWeight: 700, padding: "4px 16px", borderRadius: 100, whiteSpace: "nowrap" }}>{plan.badge}</div>}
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
              {plan.features.map(f => (
                <div key={f} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                  <Check size={14} color={plan.featured ? C.blue : C.green} />
                  <span style={{ fontSize: 13, color: C.gray700 }}>{f}</span>
                </div>
              ))}
            </div>
            <button onClick={plan.disabled ? null : () => { setSelected(plan.id); setShowPayment(true); }}
              disabled={plan.disabled}
              style={{ width: "100%", padding: "11px", borderRadius: 10, border: plan.featured ? "none" : `1px solid ${C.gray300}`, background: plan.disabled ? C.gray100 : plan.featured ? `linear-gradient(135deg,${C.navy},${C.blue})` : "#fff", color: plan.disabled ? C.gray400 : plan.featured ? "#fff" : C.gray700, cursor: plan.disabled ? "default" : "pointer", fontSize: 14, fontWeight: 600 }}>
              {plan.cta}
            </button>
          </div>
        ))}
      </div>
      <div style={{ textAlign: "center", marginTop: 24 }}>
        <div style={{ fontSize: 13, color: C.gray500, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
          <Shield size={14} />UPI ID: <strong>shikshasetu@upi</strong> • Secure Manual Verification
        </div>
      </div>
    </div>
  );
}

// ─── AI Tools Page ────────────────────────────────────────────────────────
function AIToolsPage({ isPro, setShowPricing }) {
  const [activeTool, setActiveTool] = useState(null);

  const tools = [
    {
      id: "pdf2ppt",
      icon: Presentation,
      label: "PDF → PowerPoint",
      desc: "Upload a PDF and auto-generate a structured slideshow with title slides, content slides, and formatted layouts",
      color: "#e53e3e",
      accent: "#fc8181",
      badge: "New",
      free: true
    },
    {
      id: "pdf2layout",
      icon: Grid,
      label: "PDF → Editor Layout",
      desc: "Import questions from a PDF directly into your paper editor. Auto-detects MCQs, marks, and section headers",
      color: "#2b6cb0",
      accent: "#63b3ed",
      badge: "Smart",
      free: true
    },
    {
      id: "pdf2latex",
      icon: FileCode2,
      label: "PDF → LaTeX Code",
      desc: "Convert any PDF document or question paper into clean LaTeX source code with proper math environments",
      color: "#276749",
      accent: "#68d391",
      badge: null,
      free: true
    },
    {
      id: "photo2latex",
      icon: Camera,
      label: "Photo → Text + LaTeX",
      desc: "Photograph a handwritten question or textbook page — we OCR the text and convert math to LaTeX notation",
      color: "#744210",
      accent: "#f6ad55",
      badge: "AI-Powered",
      free: false
    },
  ];

  return (
    <div style={{ padding: 28, maxWidth: 1100, margin: "0 auto" }} className="ss-fade-in">
      <div style={{ marginBottom: 30 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: "linear-gradient(135deg,#553c9a,#805ad5)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Wand2 size={18} color="#fff" />
          </div>
          <h2 style={{ fontSize: 24, fontWeight: 700, color: C.gray800, fontFamily: "'Crimson Pro',serif" }}>AI Document Tools</h2>
        </div>
        <p style={{ fontSize: 14, color: C.gray500, maxWidth: 600 }}>
          Convert, extract, and transform your documents using AI. Upload PDFs, images, or photos and get structured output in seconds.
        </p>
      </div>

      {/* Tool Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))", gap: 20, marginBottom: 32 }}>
        {tools.map(t => {
          const Icon = t.icon;
          const locked = !t.free && !isPro;
          return (
            <div key={t.id}
              onClick={() => !locked && setActiveTool(activeTool === t.id ? null : t.id)}
              style={{ background: "#fff", borderRadius: 16, border: `1.5px solid ${activeTool === t.id ? t.color : C.gray200}`, overflow: "hidden", cursor: locked ? "not-allowed" : "pointer", transition: "all .2s", boxShadow: activeTool === t.id ? `0 8px 32px ${t.color}25` : "none", transform: activeTool === t.id ? "translateY(-2px)" : "none" }}>
              {/* Top bar */}
              <div style={{ height: 6, background: `linear-gradient(90deg, ${t.color}, ${t.accent})` }} />
              <div style={{ padding: 20 }}>
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 14 }}>
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: t.color + "15", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Icon size={22} color={t.color} />
                  </div>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap", justifyContent: "flex-end" }}>
                    {t.badge && <span style={{ fontSize: 10, padding: "3px 10px", borderRadius: 100, background: t.color + "15", color: t.color, fontWeight: 700 }}>{t.badge}</span>}
                    {locked && <span style={{ fontSize: 10, padding: "3px 10px", borderRadius: 100, background: "#fef3c7", color: "#92400e", fontWeight: 700 }}>PRO</span>}
                    {!locked && <span style={{ fontSize: 10, padding: "3px 10px", borderRadius: 100, background: "#f0fdf4", color: "#166534", fontWeight: 700 }}>FREE</span>}
                  </div>
                </div>
                <div style={{ fontSize: 16, fontWeight: 700, color: C.gray800, marginBottom: 6 }}>{t.label}</div>
                <div style={{ fontSize: 13, color: C.gray500, lineHeight: 1.6, marginBottom: 16 }}>{t.desc}</div>
                <button
                  onClick={e => { e.stopPropagation(); locked ? setShowPricing(true) : setActiveTool(activeTool === t.id ? null : t.id); }}
                  style={{ width: "100%", padding: "9px", borderRadius: 10, border: "none", background: locked ? C.gray100 : `linear-gradient(135deg,${t.color},${t.accent})`, color: locked ? C.gray400 : "#fff", cursor: locked ? "pointer" : "pointer", fontSize: 13, fontWeight: 600, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                  {locked ? <><Lock size={13} /> Unlock with Pro</> : activeTool === t.id ? <><ChevronUp size={13} /> Close Tool</> : <><Play size={13} /> Open Tool</>}
                </button>
              </div>
              {/* Expanded Tool Panel */}
              {activeTool === t.id && !locked && (
                <div style={{ borderTop: `1px solid ${C.gray100}`, background: C.gray50 }}>
                  <AIToolPanel toolId={t.id} color={t.color} accent={t.accent} />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Info Banner */}
      <div style={{ background: "linear-gradient(135deg,#ede9fe,#ddd6fe)", border: "1px solid #c4b5fd", borderRadius: 14, padding: 20, display: "flex", gap: 16, alignItems: "flex-start" }}>
        <Info size={20} color="#7c3aed" style={{ flexShrink: 0, marginTop: 2 }} />
        <div>
          <div style={{ fontSize: 14, fontWeight: 600, color: "#5b21b6", marginBottom: 4 }}>How AI Tools work in ShikshaSetu</div>
          <div style={{ fontSize: 13, color: "#6d28d9", lineHeight: 1.6 }}>
            These tools use AI to parse and convert your documents. In production, each tool calls a backend API (Gemini / Claude Vision). 
            The demo below shows the full UI/UX flow — upload your file, choose settings, and get structured output instantly.
            Pro users get unlimited conversions; Free users get 3 conversions/month.
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── AI Tool Panel (inner expandable) ────────────────────────────────────
function AIToolPanel({ toolId, color, accent }) {
  const [file, setFile] = useState(null);
  const [processing, setProcessing] = useState(false);
  const [done, setDone] = useState(false);
  const [result, setResult] = useState(null);
  const [options, setOptions] = useState({
    slides: "auto",
    latex_env: "article",
    ocr_lang: "English + Hindi",
    output_format: "structured"
  });
  const fileRef = useRef();

  const TOOL_CONFIG = {
    pdf2ppt: {
      title: "PDF → PowerPoint Converter",
      accept: ".pdf",
      desc: "Upload your PDF and we'll generate a structured .pptx file",
      options: [
        { key: "slides", label: "Slides per topic", opts: ["auto","1","2","3"] },
        { key: "output_format", label: "Layout style", opts: ["structured","minimal","academic"] },
      ],
      sampleOutput: `📊 Generated Presentation\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\nSlide 1: Title — Physics Unit Test Ch.12\nSlide 2: Wave Optics — Key Concepts\n  • Huygens' Principle\n  • Interference & Diffraction\nSlide 3: Questions — Section A (MCQ)\n  • Q1. Wavelength of sodium... [2m]\n  • Q2. Young's double slit... [2m]\nSlide 4: Questions — Section B (Subjective)\n  • Q5. Derive expression... [5m]\nSlide 5: Summary & Answer Key\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n✅ 5 slides generated · Download .pptx below`,
      downloadLabel: "Download .pptx",
    },
    pdf2layout: {
      title: "PDF → Editor Layout",
      accept: ".pdf",
      desc: "We'll parse your PDF and load its questions into the paper editor",
      options: [
        { key: "output_format", label: "Question detection", opts: ["structured","auto","manual review"] },
      ],
      sampleOutput: `📋 Detected 18 Questions\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n✓ Section A — MCQ (Q1–Q10, 1 mark each)\n  Q1 [MCQ] A particle moves with velocity v=3t²...\n  Q2 [MCQ] The unit of electric flux is...\n  ...\n✓ Section B — Short Answer (Q11–Q14, 3 marks)\n  Q11 [Subjective] Derive the expression for...\n✓ Section C — Long Answer (Q15–Q18, 5 marks)\n  Q15 [Subjective] State and prove Gauss's law...\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n✅ Ready to load into editor →`,
      downloadLabel: "Load into Editor →",
    },
    pdf2latex: {
      title: "PDF → LaTeX Code",
      accept: ".pdf",
      desc: "Get clean LaTeX source with proper math, tables, and formatting",
      options: [
        { key: "latex_env", label: "Document class", opts: ["article","exam","beamer","report"] },
        { key: "output_format", label: "Math style", opts: ["structured","amsmath","raw"] },
      ],
      sampleOutput: `\\documentclass{exam}\n\\usepackage{amsmath, amssymb}\n\\begin{document}\n\n\\begin{center}\n  {\\large\\textbf{DELHI PUBLIC SCHOOL}}\\\\\n  Physics Unit Test --- Class XII\n\\end{center}\n\n\\begin{questions}\n\n\\question[2] A particle moves with velocity\n$v = 3t^2 - 2t + 1$ m/s. Find the acceleration\nat $t = 2$ s.\n\\begin{choices}\n  \\choice $10\\text{ m/s}^2$\n  \\choice $11\\text{ m/s}^2$\n  \\CorrectChoice $12\\text{ m/s}^2$\n  \\choice $13\\text{ m/s}^2$\n\\end{choices}\n\n\\end{questions}\n\\end{document}`,
      downloadLabel: "Download .tex file",
    },
    photo2latex: {
      title: "Photo → Text + LaTeX",
      accept: ".jpg,.jpeg,.png,.webp",
      desc: "Photograph a handwritten question or textbook page",
      options: [
        { key: "ocr_lang", label: "OCR Language", opts: ["English","English + Hindi","Hindi","Marathi"] },
        { key: "output_format", label: "Output format", opts: ["structured","raw text","LaTeX only"] },
      ],
      sampleOutput: `📷 OCR Result — Page 1\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n📝 Extracted Text:\n"Find the value of x if 2x² + 3x − 5 = 0\nusing the quadratic formula."\n\n🔢 LaTeX Output:\n\\textbf{Question:} Find the value of $x$ if\n$$2x^2 + 3x - 5 = 0$$\nusing the quadratic formula.\n\n\\textbf{Solution hint:}\n$$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$$\nwhere $a=2,\\; b=3,\\; c=-5$\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n✅ Text extracted & converted to LaTeX`,
      downloadLabel: "Copy LaTeX / Download .tex",
    },
  };

  const cfg = TOOL_CONFIG[toolId];
  if (!cfg) return null;

  const handleProcess = () => {
    if (!file) return;
    setProcessing(true);
    setDone(false);
    setTimeout(() => {
      setProcessing(false);
      setDone(true);
      setResult(cfg.sampleOutput);
    }, 2200);
  };

  return (
    <div style={{ padding: 20 }}>
      <div style={{ fontSize: 15, fontWeight: 700, color: C.gray800, marginBottom: 14, display: "flex", alignItems: "center", gap: 8 }}>
        <Wand2 size={16} color={color} /> {cfg.title}
      </div>

      {/* Upload */}
      <div
        onClick={() => fileRef.current?.click()}
        style={{ border: `2px dashed ${file ? color : C.gray300}`, borderRadius: 12, padding: "20px 16px", textAlign: "center", cursor: "pointer", background: file ? color + "08" : "#fafafa", marginBottom: 14, transition: "all .2s" }}>
        <input ref={fileRef} type="file" accept={cfg.accept} style={{ display: "none" }} onChange={e => { setFile(e.target.files?.[0] || null); setDone(false); setResult(null); }} />
        {file ? (
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}>
            <CheckCircle2 size={18} color={color} />
            <span style={{ fontSize: 13, color: color, fontWeight: 600 }}>{file.name}</span>
            <button onClick={e => { e.stopPropagation(); setFile(null); setDone(false); setResult(null); }} style={{ background: "none", border: "none", cursor: "pointer", color: C.gray400 }}><X size={14} /></button>
          </div>
        ) : (
          <div>
            <Upload size={24} color={C.gray400} style={{ margin: "0 auto 8px", display: "block" }} />
            <div style={{ fontSize: 13, color: C.gray600, fontWeight: 500 }}>Click to upload {cfg.accept} file</div>
            <div style={{ fontSize: 11, color: C.gray400, marginTop: 4 }}>{cfg.desc}</div>
          </div>
        )}
      </div>

      {/* Options */}
      {cfg.options.length > 0 && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 14 }}>
          {cfg.options.map(opt => (
            <div key={opt.key}>
              <label style={{ fontSize: 11, color: C.gray500, display: "block", marginBottom: 4, textTransform: "uppercase", letterSpacing: 0.5 }}>{opt.label}</label>
              <select value={options[opt.key]} onChange={e => setOptions(o => ({...o, [opt.key]: e.target.value}))}
                style={{ width: "100%", padding: "7px 10px", borderRadius: 8, border: `1px solid ${C.gray200}`, fontSize: 12, color: C.gray700, background: "#fff", cursor: "pointer" }}>
                {opt.opts.map(o => <option key={o}>{o}</option>)}
              </select>
            </div>
          ))}
        </div>
      )}

      {/* Process button */}
      <button onClick={handleProcess} disabled={!file || processing}
        style={{ width: "100%", padding: "11px", borderRadius: 10, border: "none", background: !file || processing ? C.gray200 : `linear-gradient(135deg,${color},${accent})`, color: !file || processing ? C.gray400 : "#fff", cursor: !file || processing ? "not-allowed" : "pointer", fontSize: 14, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", gap: 10, marginBottom: 14, transition: "all .2s" }}>
        {processing ? (
          <><Loader size={16} style={{ animation: "spin 1s linear infinite" }} /> Processing... AI at work</>
        ) : done ? (
          <><CheckCircle2 size={16} /> Processed ✓ — Run again</>
        ) : (
          <><Wand2 size={16} /> Convert Now</>
        )}
      </button>

      {/* Spinner CSS */}
      <style>{`@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}`}</style>

      {/* Result */}
      {done && result && (
        <div className="ss-fade-in" style={{ background: C.gray900, borderRadius: 12, padding: 16, border: `1px solid ${color}40` }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
            <span style={{ fontSize: 12, color: color, fontWeight: 600, display: "flex", alignItems: "center", gap: 6 }}>
              <CheckCircle2 size={13} /> Output Ready
            </span>
            <div style={{ display: "flex", gap: 8 }}>
              <button onClick={() => navigator.clipboard?.writeText(result)}
                style={{ padding: "4px 10px", borderRadius: 6, border: `1px solid ${color}40`, background: "transparent", color: color, cursor: "pointer", fontSize: 11, display: "flex", alignItems: "center", gap: 4 }}>
                <Copy size={11} /> Copy
              </button>
              <button style={{ padding: "4px 10px", borderRadius: 6, border: "none", background: `linear-gradient(135deg,${color},${accent})`, color: "#fff", cursor: "pointer", fontSize: 11, display: "flex", alignItems: "center", gap: 4 }}>
                <Download size={11} /> {cfg.downloadLabel}
              </button>
            </div>
          </div>
          <pre style={{ margin: 0, fontSize: 11.5, color: "#e2e8f0", lineHeight: 1.8, fontFamily: "'JetBrains Mono',monospace", whiteSpace: "pre-wrap", wordBreak: "break-word" }}>
            {result}
          </pre>
        </div>
      )}
    </div>
  );
}


function PaywallModal({ credits, onUpgrade, onClose }) {
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, backdropFilter: "blur(4px)" }}>
      <div style={{ background: "#fff", borderRadius: 20, padding: 36, maxWidth: 440, width: "90%", textAlign: "center" }} className="ss-fade-in">
        <div style={{ width: 64, height: 64, borderRadius: "50%", background: "#fff3cd", border: "2px solid #f6ad55", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
          <Lock size={28} color="#f6ad55" />
        </div>
        <h3 style={{ fontFamily: "'Crimson Pro',serif", fontSize: 26, fontWeight: 700, color: C.gray800, marginBottom: 10 }}>Free Credits Used Up!</h3>
        <p style={{ fontSize: 15, color: C.gray600, lineHeight: 1.6, marginBottom: 24 }}>
          You've used all 3 free PDF downloads. Upgrade to <strong>ShikshaSetu Pro</strong> for unlimited papers, all templates, and more.
        </p>
        <div style={{ background: C.sky, borderRadius: 12, padding: 16, marginBottom: 24, textAlign: "left" }}>
          {["Unlimited PDF Downloads","All 11 Pro Templates","Full LaTeX Support","Image & PDF Import"].map(f => (
            <div key={f} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8, fontSize: 14, color: C.gray700 }}>
              <Check size={14} color={C.green} /> {f}
            </div>
          ))}
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button onClick={onClose} style={{ flex: 1, padding: "11px", borderRadius: 10, border: `1px solid ${C.gray200}`, background: "#fff", cursor: "pointer", fontSize: 14, color: C.gray600 }}>
            Maybe Later
          </button>
          <button onClick={onUpgrade} style={{ flex: 2, padding: "11px", borderRadius: 10, border: "none", background: `linear-gradient(135deg,${C.navy},${C.blue})`, color: "#fff", cursor: "pointer", fontSize: 14, fontWeight: 700 }}>
            Upgrade — ₹200/mo →
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Pricing Modal ────────────────────────────────────────────────────────
function PricingModal({ onUpgrade, onClose }) {
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, backdropFilter: "blur(4px)", padding: 20 }}>
      <div style={{ background: C.gray50, borderRadius: 20, maxWidth: 860, width: "100%", maxHeight: "90vh", overflow: "auto" }} className="ss-fade-in">
        <div style={{ padding: 28 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
            <div>
              <h3 style={{ fontFamily: "'Crimson Pro',serif", fontSize: 26, fontWeight: 700, color: C.gray800 }}>Upgrade to Pro</h3>
              <p style={{ fontSize: 14, color: C.gray500 }}>Unlock unlimited papers and all premium features</p>
            </div>
            <button onClick={onClose} style={{ background: C.gray200, border: "none", borderRadius: "50%", width: 32, height: 32, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <X size={16} color={C.gray600} />
            </button>
          </div>
          <PricingCards onUpgrade={onUpgrade} />
        </div>
      </div>
    </div>
  );
}
