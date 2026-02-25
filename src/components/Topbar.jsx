import { Menu, Crown, Plus } from "lucide-react";
import { C } from "../constants";

const PAGE_TITLES = {
  dashboard: "Dashboard",
  editor:    "Paper Editor",
  templates: "Template Gallery",
  library:   "My Library",
  pricing:   "Pricing",
};

export default function Topbar({
  sidebarOpen, setSidebarOpen, page, user,
  isPro, setShowPricing, onNewPaper,
}) {
  return (
    <div
      style={{
        height:       60,
        background:   "#fff",
        borderBottom: `1px solid ${C.gray200}`,
        display:      "flex",
        alignItems:   "center",
        padding:      "0 20px",
        gap:          16,
        flexShrink:   0,
      }}
    >
      <button
        onClick={() => setSidebarOpen((o) => !o)}
        style={{ background: "none", border: "none", cursor: "pointer", color: C.gray500, display: "flex" }}
      >
        <Menu size={20} />
      </button>

      <h2 style={{ fontSize: 17, fontWeight: 600, color: C.gray800 }}>
        {PAGE_TITLES[page] || "ShikshaSetu"}
      </h2>

      <div style={{ flex: 1 }} />

      {!isPro && (
        <button
          onClick={() => setShowPricing(true)}
          style={{
            display: "flex", alignItems: "center", gap: 8,
            padding: "7px 16px", borderRadius: 8, border: "none",
            background: "linear-gradient(135deg,#f6ad55,#ed8936)",
            color: "#fff", cursor: "pointer", fontSize: 13, fontWeight: 600,
          }}
        >
          <Crown size={14} /> Upgrade to Pro
        </button>
      )}

      {page !== "editor" && (
        <button
          onClick={onNewPaper}
          style={{
            display: "flex", alignItems: "center", gap: 8,
            padding: "7px 16px", borderRadius: 8, border: "none",
            background: C.blue, color: "#fff", cursor: "pointer", fontSize: 13, fontWeight: 600,
          }}
        >
          <Plus size={14} /> New Paper
        </button>
      )}

      {/* Avatar */}
      <div
        style={{
          width: 36, height: 36, borderRadius: "50%",
          background: `linear-gradient(135deg,${C.navy},${C.mid})`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontWeight: 700, color: "#fff", fontSize: 14, cursor: "pointer",
        }}
      >
        {user?.avatar || "T"}
      </div>
    </div>
  );
}
