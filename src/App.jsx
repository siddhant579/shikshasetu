import { useState } from "react";
import Landing    from "./components/Landing";
import Auth       from "./components/Auth";
import Sidebar    from "./components/Sidebar";
import Topbar     from "./components/Topbar";
import Dashboard  from "./components/Dashboard";
import Editor     from "./components/Editor";
import Templates  from "./components/Templates";
import Library    from "./components/Library";
import { PricingPage, PricingModal, PaywallModal } from "./components/Pricing";
import { MOCK_PAPERS, SAMPLE_QUESTIONS } from "./constants";

export default function App() {
  // ── Routing ────────────────────────────────────────────────────────────────
  const [page, setPage] = useState("landing"); // landing | auth | dashboard | editor | templates | library | pricing

  // ── Auth ───────────────────────────────────────────────────────────────────
  const [user, setUser] = useState(null);

  // ── Credits / Pro ──────────────────────────────────────────────────────────
  const [credits, setCredits] = useState(3);
  const [isPro,   setIsPro]   = useState(false);

  // ── Modals ─────────────────────────────────────────────────────────────────
  const [showPaywall, setShowPaywall] = useState(false);
  const [showPricing, setShowPricing] = useState(false);

  // ── Papers ─────────────────────────────────────────────────────────────────
  const [papers, setPapers]           = useState(MOCK_PAPERS);
  const [editingPaper, setEditingPaper] = useState(null);

  // ── Sidebar ────────────────────────────────────────────────────────────────
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // ── Handlers ───────────────────────────────────────────────────────────────
  const handleAuth = (userData) => {
    setUser(userData);
    setPage("dashboard");
  };

  const handleLogout = () => {
    setUser(null);
    setPage("landing");
  };

  const handleDownload = () => {
    if (!isPro && credits <= 0) { setShowPaywall(true); return; }
    if (!isPro) setCredits((c) => c - 1);
    alert("✅ PDF exported successfully! (Simulated — integrate usePdfExport hook for real export)");
  };

  const handleNewPaper = (template = null) => {
    setEditingPaper({
      template,
      questions: SAMPLE_QUESTIONS,
      meta: {
        institute: "",
        teacher:   "",
        subject:   "Physics",
        class:     "12",
        marks:     100,
        duration:  "3 Hours",
      },
    });
    setPage("editor");
  };

  const handleUpgrade = () => {
    setIsPro(true);
    setShowPaywall(false);
    setShowPricing(false);
    setPage("dashboard");
  };

  // ── Unauthenticated screens ────────────────────────────────────────────────
  if (page === "landing") return <Landing onGetStarted={() => setPage("auth")} />;
  if (page === "auth")    return <Auth onAuth={handleAuth} onBack={() => setPage("landing")} />;

  // ── Authenticated shell ────────────────────────────────────────────────────
  return (
    <div style={{ display: "flex", height: "100vh", overflow: "hidden", background: "#f0f4f8" }}>
      <Sidebar
        open={sidebarOpen}
        page={page}
        setPage={setPage}
        user={user}
        credits={credits}
        isPro={isPro}
        onLogout={handleLogout}
        onNewPaper={handleNewPaper}
        setShowPricing={setShowPricing}
      />

      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <Topbar
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          page={page}
          user={user}
          credits={credits}
          isPro={isPro}
          setShowPricing={setShowPricing}
          onNewPaper={handleNewPaper}
        />

        <div style={{ flex: 1, overflow: "auto" }}>
          {page === "dashboard" && (
            <Dashboard
              papers={papers}
              credits={credits}
              isPro={isPro}
              onNewPaper={handleNewPaper}
              setPage={setPage}
              onEdit={(p) => { setEditingPaper(p); setPage("editor"); }}
            />
          )}

          {page === "editor" && (
            <Editor
              paper={editingPaper}
              onDownload={handleDownload}
              credits={credits}
              isPro={isPro}
              setShowPaywall={setShowPaywall}
              onBack={() => setPage("dashboard")}
            />
          )}

          {page === "templates" && (
            <Templates
              onUse={(t) => handleNewPaper(t)}
              isPro={isPro}
              setShowPricing={setShowPricing}
            />
          )}

          {page === "library" && (
            <Library
              papers={papers}
              onEdit={(p) => { setEditingPaper(p); setPage("editor"); }}
            />
          )}

          {page === "pricing" && (
            <PricingPage onUpgrade={handleUpgrade} />
          )}
        </div>
      </div>

      {/* ── Modals ── */}
      {showPaywall && (
        <PaywallModal
          credits={credits}
          onUpgrade={() => { setShowPaywall(false); setShowPricing(true); }}
          onClose={() => setShowPaywall(false)}
        />
      )}

      {showPricing && (
        <PricingModal
          onUpgrade={handleUpgrade}
          onClose={() => setShowPricing(false)}
        />
      )}
    </div>
  );
}
