import { FileText, Edit3, Download, Copy, Library as LibIcon } from "lucide-react";
import { C } from "../constants";

const COLORS = [C.blue, C.green, C.purple];

export default function Library({ papers, onEdit }) {
  return (
    <div className="ss-fade-in" style={{ padding: 28, maxWidth: 1000, margin: "0 auto" }}>
      <h2 style={{ fontSize: 22, fontWeight: 700, color: C.gray800, fontFamily: "'Crimson Pro',serif", marginBottom: 20 }}>
        My Paper Library
      </h2>

      {papers.length === 0 ? (
        <div style={{ textAlign: "center", padding: "80px 20px", color: C.gray400 }}>
          <LibIcon size={48} style={{ margin: "0 auto 16px", display: "block" }} />
          <div style={{ fontSize: 16 }}>No papers yet. Create your first paper!</div>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {papers.map((p, i) => (
            <div
              key={p.id}
              style={{
                background: "#fff",
                borderRadius: 12,
                border: `1px solid ${C.gray200}`,
                padding: "18px 20px",
                display: "flex",
                alignItems: "center",
                gap: 16,
              }}
            >
              <div
                style={{
                  width: 48, height: 48,
                  borderRadius: 12,
                  background: COLORS[i % 3] + "15",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}
              >
                <FileText size={22} color={COLORS[i % 3]} />
              </div>

              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 15, fontWeight: 600, color: C.gray800, marginBottom: 4 }}>
                  {p.title}
                </div>
                <div style={{ fontSize: 13, color: C.gray500 }}>
                  {p.subject} • {p.questions} questions • Template: {p.template}
                </div>
                <div style={{ fontSize: 12, color: C.gray400, marginTop: 2 }}>
                  Created: {p.date} • Downloaded: {p.downloads}×
                </div>
              </div>

              <div style={{ display: "flex", gap: 8 }}>
                <button
                  onClick={() => onEdit(p)}
                  style={{ padding: "7px 14px", borderRadius: 8, border: `1px solid ${C.gray200}`, background: "#fff", cursor: "pointer", fontSize: 13, color: C.gray600, display: "flex", alignItems: "center", gap: 6 }}
                >
                  <Edit3 size={13} /> Edit
                </button>
                <button
                  style={{ padding: "7px 14px", borderRadius: 8, border: "none", background: C.blue, cursor: "pointer", fontSize: 13, color: "#fff", display: "flex", alignItems: "center", gap: 6 }}
                >
                  <Download size={13} /> PDF
                </button>
                <button
                  style={{ padding: "7px 14px", borderRadius: 8, border: `1px solid ${C.gray200}`, background: "#fff", cursor: "pointer", fontSize: 13, color: C.gray600, display: "flex", alignItems: "center", gap: 6 }}
                >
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
