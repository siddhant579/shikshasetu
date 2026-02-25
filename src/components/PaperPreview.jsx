import MathText from "./MathText";

export default function PaperPreview({ meta, questions, template }) {
  const totalMarks = questions.reduce((a, q) => a + (q.marks || 0), 0);
  const accent     = template.color;

  return (
    <div
      className="paper-preview"
      style={{
        background:   "#fff",
        boxShadow:    "0 4px 40px rgba(0,0,0,0.12)",
        borderRadius: 4,
        overflow:     "hidden",
        minHeight:    900,
      }}
    >
      {/* Colour Header */}
      <div style={{ background: accent, padding: "20px 32px", textAlign: "center" }}>
        <div style={{ fontSize: 18, fontWeight: 700, color: "#fff", textTransform: "uppercase", letterSpacing: 2 }}>
          {meta.institute || "Institute Name"}
        </div>
        <div style={{ fontSize: 12, color: "rgba(255,255,255,0.8)", marginTop: 4, letterSpacing: 1 }}>
          QUESTION PAPER
        </div>
      </div>

      {/* Paper Info Row */}
      <div
        style={{
          borderBottom: `2px solid ${accent}`,
          padding:      "12px 32px",
          display:      "flex",
          justifyContent: "space-between",
          flexWrap:     "wrap",
          gap:          8,
          background:   accent + "08",
        }}
      >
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
      <div style={{ padding: "10px 32px", borderBottom: "1px solid #e2e8f0", background: "#fafafa" }}>
        <div style={{ fontSize: 11, color: "#64748b", fontStyle: "italic" }}>
          General Instructions: All questions are compulsory. Marks are indicated in brackets.
          Use of calculator is not permitted. Write answers in the spaces provided.
        </div>
      </div>

      {/* Questions */}
      <div style={{ padding: "20px 32px" }}>
        {questions.length === 0 ? (
          <div style={{ textAlign: "center", padding: "60px 20px", color: "#94a3b8", fontSize: 14 }}>
            Add questions to see the preview
          </div>
        ) : (
          questions.map((q, i) => (
            <div
              key={q.id}
              style={{
                marginBottom: 22,
                paddingBottom: 18,
                borderBottom: i < questions.length - 1 ? "1px dashed #e2e8f0" : "none",
              }}
            >
              <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                <span style={{ fontSize: 13, fontWeight: 700, color: accent, minWidth: 24 }}>
                  Q{i + 1}.
                </span>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: 16 }}>
                    <div style={{ fontSize: 13, color: "#1e293b", lineHeight: 1.7, flex: 1 }}>
                      <MathText text={q.text || "Question text here…"} />
                    </div>
                    <span style={{ fontSize: 11, color: "#94a3b8", whiteSpace: "nowrap" }}>
                      [{q.marks} marks]
                    </span>
                  </div>

                  {/* MCQ Options */}
                  {q.type === "mcq" && q.options && (
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4px 20px", marginTop: 8 }}>
                      {q.options.map((opt, j) => (
                        <div key={j} style={{ fontSize: 12, color: "#334155" }}>
                          ({String.fromCharCode(65 + j)}) <MathText text={opt} />
                        </div>
                      ))}
                    </div>
                  )}

                  {/* True / False */}
                  {q.type === "truefalse" && (
                    <div style={{ fontSize: 12, color: "#64748b", marginTop: 4 }}>
                      (a) True &nbsp;&nbsp;&nbsp; (b) False
                    </div>
                  )}

                  {/* Subjective answer space */}
                  {q.type === "subjective" && (
                    <div
                      style={{
                        marginTop: 10,
                        border:       "1px dashed #cbd5e0",
                        borderRadius: 4,
                        height:       60,
                        background:   "#fafafa",
                      }}
                    />
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Footer */}
      <div
        style={{
          padding:      "12px 32px",
          borderTop:    `2px solid ${accent}`,
          background:   accent + "08",
          textAlign:    "center",
        }}
      >
        <div style={{ fontSize: 11, color: "#94a3b8" }}>
          — End of Paper — | Created with ShikshaSetu
        </div>
      </div>
    </div>
  );
}
