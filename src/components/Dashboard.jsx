import { FileText, Zap, Download, Layers, Edit3, ChevronRight, Atom, FlaskConical, Calculator } from "lucide-react";
import { C } from "../constants";

export default function Dashboard({ papers, credits, isPro, onNewPaper, setPage, onEdit }) {
  const stats = [
    { label: "Papers Created",  value: papers.length,                                    icon: FileText, color: C.blue   },
    { label: "Credits Left",    value: isPro ? "∞" : credits,                            icon: Zap,      color: C.green  },
    { label: "Total Downloads", value: papers.reduce((a, p) => a + p.downloads, 0),      icon: Download, color: C.purple },
    { label: "Templates Used",  value: 3,                                                icon: Layers,   color: "#ed8936"},
  ];

  const quickStarts = [
    { icon: Atom,        label: "Physics Paper",     sub: "Mechanics, Optics, EMI…",         color: C.mid    },
    { icon: FlaskConical,label: "Chemistry Paper",   sub: "Organic, Inorganic, Physical",    color: "#276749"},
    { icon: Calculator,  label: "Mathematics Paper", sub: "Calculus, Algebra, Geometry",     color: "#553c9a"},
  ];

  const paperColors = [C.blue, C.green, C.purple];

  return (
    <div className="ss-fade-in" style={{ padding: 28, maxWidth: 1100, margin: "0 auto" }}>

      {/* Welcome Banner */}
      <div
        style={{
          background: `linear-gradient(135deg, ${C.blue} 0%, ${C.mid} 100%)`,
          borderRadius: 16, padding: 28, marginBottom: 24,
          position: "relative", overflow: "hidden",
        }}
      >
        <div style={{ position: "absolute", right: -20, top: -20, width: 160, height: 160, borderRadius: "50%", background: "rgba(255,255,255,0.05)" }} />
        <div style={{ position: "absolute", right: 40, bottom: -40, width: 100, height: 100, borderRadius: "50%", background: "rgba(255,255,255,0.05)" }} />

        <h2 style={{ fontFamily: "'Crimson Pro',serif", fontSize: 26, fontWeight: 700, color: "#fff", marginBottom: 6 }}>
          Good morning! 🌅
        </h2>
        <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 14, marginBottom: 20 }}>
          Ready to create today's question paper? You have{" "}
          <strong>{isPro ? "unlimited" : `${credits} free`}</strong> download{credits !== 1 ? "s" : ""} remaining.
        </p>
        <div style={{ display: "flex", gap: 12 }}>
          <button
            onClick={() => onNewPaper()}
            style={{ padding: "10px 22px", borderRadius: 8, border: "none", background: "#fff", color: C.blue, cursor: "pointer", fontSize: 14, fontWeight: 700 }}
          >
            + Create New Paper
          </button>
          <button
            onClick={() => setPage("templates")}
            style={{ padding: "10px 22px", borderRadius: 8, border: "1px solid rgba(255,255,255,0.4)", background: "rgba(255,255,255,0.1)", color: "#fff", cursor: "pointer", fontSize: 14 }}
          >
            Browse Templates
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 28 }}>
        {stats.map(({ label, value, icon: Icon, color }) => (
          <div key={label} style={{ background: "#fff", borderRadius: 12, padding: 20, border: `1px solid ${C.gray200}` }}>
            <div style={{ width: 40, height: 40, borderRadius: 10, background: color + "15", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 12 }}>
              <Icon size={18} color={color} />
            </div>
            <div style={{ fontSize: 28, fontWeight: 700, color: C.gray800, fontFamily: "'Crimson Pro',serif" }}>{value}</div>
            <div style={{ fontSize: 13, color: C.gray500, marginTop: 2 }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Quick Start */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14, marginBottom: 28 }}>
        {quickStarts.map(({ icon: Icon, label, sub, color }) => (
          <button
            key={label}
            onClick={() => onNewPaper()}
            style={{
              background: "#fff", border: `1px solid ${C.gray200}`, borderRadius: 12,
              padding: "18px 20px", cursor: "pointer", textAlign: "left",
              display: "flex", alignItems: "center", gap: 14, transition: "all .2s",
            }}
          >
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
          <button onClick={() => setPage("library")} style={{ fontSize: 13, color: C.mid, border: "none", background: "none", cursor: "pointer" }}>
            View All →
          </button>
        </div>

        {papers.map((p, i) => (
          <div
            key={p.id}
            style={{
              padding: "14px 20px",
              borderBottom: i < papers.length - 1 ? `1px solid ${C.gray100}` : "none",
              display: "flex", alignItems: "center", gap: 14,
            }}
          >
            <div style={{ width: 40, height: 40, borderRadius: 10, background: paperColors[i % 3] + "15", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <FileText size={18} color={paperColors[i % 3]} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 500, color: C.gray800 }}>{p.title}</div>
              <div style={{ fontSize: 12, color: C.gray500 }}>{p.subject} • {p.questions} questions • {p.date}</div>
            </div>
            <span style={{ fontSize: 11, padding: "3px 10px", borderRadius: 100, background: C.gray100, color: C.gray600 }}>
              {p.template}
            </span>
            <div style={{ display: "flex", gap: 8 }}>
              <button
                onClick={() => onEdit(p)}
                style={{ padding: "6px 12px", borderRadius: 7, border: `1px solid ${C.gray200}`, background: "#fff", cursor: "pointer", fontSize: 12, color: C.gray600, display: "flex", alignItems: "center", gap: 4 }}
              >
                <Edit3 size={12} /> Edit
              </button>
              <button
                style={{ padding: "6px 12px", borderRadius: 7, border: "none", background: C.blue, cursor: "pointer", fontSize: 12, color: "#fff", display: "flex", alignItems: "center", gap: 4 }}
              >
                <Download size={12} /> PDF
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
