import { BookOpen, Grid, Plus, Layers, Library, Crown, LogOut } from "lucide-react";
import { C } from "../constants";

const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard",  icon: Grid },
  { id: "editor",    label: "New Paper",  icon: Plus },
  { id: "templates", label: "Templates",  icon: Layers },
  { id: "library",   label: "My Library", icon: Library },
  { id: "pricing",   label: "Pricing",    icon: Crown },
];

export default function Sidebar({
  open, page, setPage, user, credits, isPro,
  onLogout, onNewPaper, setShowPricing,
}) {
  return (
    <div
      style={{
        width:      open ? 240 : 64,
        background: C.blue,
        display:    "flex",
        flexDirection: "column",
        transition: "width .3s ease",
        overflow:   "hidden",
        flexShrink: 0,
        zIndex:     10,
      }}
    >
      {/* Logo */}
      <div
        style={{
          padding: open ? "20px 20px 16px" : "20px 16px 16px",
          borderBottom: "1px solid rgba(255,255,255,0.1)",
          display: "flex",
          alignItems: "center",
          gap: 10,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: 36, height: 36,
            background: "linear-gradient(135deg,#f6ad55,#ed8936)",
            borderRadius: 9,
            display: "flex", alignItems: "center", justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <BookOpen size={18} color="#fff" />
        </div>
        {open && (
          <div style={{ overflow: "hidden" }}>
            <div style={{ fontFamily: "'Crimson Pro',serif", fontWeight: 700, fontSize: 17, color: "#fff", whiteSpace: "nowrap" }}>
              ShikshaSetu
            </div>
            <div style={{ fontSize: 9, color: "rgba(255,255,255,0.4)", letterSpacing: 1.5, whiteSpace: "nowrap" }}>
              PAPER BUILDER
            </div>
          </div>
        )}
      </div>

      {/* Credits Badge */}
      {open && (
        <div
          style={{
            margin: "14px 14px 4px",
            background: isPro ? "rgba(246,173,85,0.2)" : "rgba(255,255,255,0.08)",
            border: `1px solid ${isPro ? "rgba(246,173,85,0.4)" : "rgba(255,255,255,0.15)"}`,
            borderRadius: 10,
            padding: "10px 14px",
          }}
        >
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
                <span style={{ fontSize: 13, fontWeight: 700, color: credits > 0 ? "#f6ad55" : C.red }}>
                  {credits}/3
                </span>
              </div>
              <div style={{ height: 4, borderRadius: 2, background: "rgba(255,255,255,0.15)", overflow: "hidden" }}>
                <div
                  style={{
                    height: "100%",
                    width: `${(credits / 3) * 100}%`,
                    background: credits > 0 ? "linear-gradient(90deg,#f6ad55,#ed8936)" : C.red,
                    borderRadius: 2,
                    transition: "width .5s",
                  }}
                />
              </div>
              <button
                onClick={() => setShowPricing(true)}
                style={{
                  marginTop: 8, width: "100%", padding: 5, borderRadius: 6,
                  border: "none", background: "rgba(246,173,85,0.25)",
                  color: "#f6ad55", cursor: "pointer", fontSize: 11, fontWeight: 600,
                }}
              >
                Upgrade — ₹200/mo
              </button>
            </div>
          )}
        </div>
      )}

      {/* Nav */}
      <nav style={{ flex: 1, padding: "8px 10px", display: "flex", flexDirection: "column", gap: 2 }}>
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
          const active = page === id;
          const onClick = id === "editor" ? onNewPaper : () => setPage(id);
          return (
            <button
              key={id}
              onClick={onClick}
              title={!open ? label : ""}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: open ? "10px 12px" : "10px",
                borderRadius: 8,
                border: "none",
                cursor: "pointer",
                background: active ? "rgba(255,255,255,0.15)" : "transparent",
                color: active ? "#fff" : "rgba(255,255,255,0.6)",
                transition: "all .2s",
                width: "100%",
                justifyContent: open ? "flex-start" : "center",
              }}
            >
              <Icon size={17} />
              {open && (
                <span style={{ fontSize: 14, fontWeight: active ? 600 : 400, whiteSpace: "nowrap" }}>
                  {label}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* User */}
      <div style={{ padding: "12px 10px", borderTop: "1px solid rgba(255,255,255,0.1)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 12px" }}>
          <div
            style={{
              width: 32, height: 32, borderRadius: "50%",
              background: "linear-gradient(135deg,#f6ad55,#ed8936)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontWeight: 700, color: "#fff", fontSize: 13, flexShrink: 0,
            }}
          >
            {user?.avatar || "T"}
          </div>
          {open && (
            <>
              <div style={{ flex: 1, overflow: "hidden" }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#fff", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                  {user?.name}
                </div>
                <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                  {user?.email}
                </div>
              </div>
              <button
                onClick={onLogout}
                title="Logout"
                style={{ background: "none", border: "none", cursor: "pointer", color: "rgba(255,255,255,0.4)", padding: 4 }}
              >
                <LogOut size={14} />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
