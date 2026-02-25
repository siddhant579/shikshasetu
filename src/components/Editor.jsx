import { useState, useRef } from "react";
import {
  ArrowLeft, Settings, Eye, Download, Save, Lock,
  List, AlignLeft, ToggleLeft, Upload, Plus, Trash2,
  GripVertical, Image,
} from "lucide-react";
import { C, TEMPLATES, SAMPLE_QUESTIONS, inputStyle } from "../constants";
import MathText from "./MathText";
import PaperPreview from "./PaperPreview";

export default function Editor({ paper, onDownload, credits, isPro, setShowPaywall, onBack }) {
  const [meta, setMeta] = useState(
    paper?.meta || {
      institute: "Delhi Public School",
      teacher:   "Mr. Rajesh Kumar",
      subject:   "Physics",
      class:     "12",
      marks:     70,
      duration:  "3 Hours",
    }
  );
  const [questions, setQuestions] = useState(paper?.questions || SAMPLE_QUESTIONS);
  const [selectedTemplate, setSelectedTemplate] = useState(TEMPLATES[0]);
  const [activeQ, setActiveQ]         = useState(null);
  const [previewMode, setPreviewMode] = useState("split"); // split | editor | preview
  const previewRef = useRef(null);

  const totalMarks = questions.reduce((a, q) => a + (q.marks || 0), 0);

  const addQuestion = (type) => {
    const newQ = {
      id:      Date.now(),
      type,
      text:    "",
      marks:   type === "mcq" ? 2 : type === "truefalse" ? 1 : 4,
      options: type === "mcq" ? ["Option A", "Option B", "Option C", "Option D"] : null,
      answer:  null,
      image:   null,
    };
    setQuestions((qs) => [...qs, newQ]);
    setActiveQ(newQ.id);
  };

  const updateQ  = (id, updates) => setQuestions((qs) => qs.map((q) => (q.id === id ? { ...q, ...updates } : q)));
  const deleteQ  = (id)          => setQuestions((qs) => qs.filter((q) => q.id !== id));

  const canDownload = isPro || credits > 0;

  return (
    <div style={{ display: "flex", height: "100%", flexDirection: "column", background: C.gray50 }}>

      {/* Toolbar */}
      <div
        style={{
          padding: "10px 20px",
          background: "#fff",
          borderBottom: `1px solid ${C.gray200}`,
          display: "flex",
          alignItems: "center",
          gap: 12,
          flexShrink: 0,
          flexWrap: "wrap",
        }}
      >
        <button
          onClick={onBack}
          style={{ padding: "6px 12px", borderRadius: 7, border: `1px solid ${C.gray200}`, background: "#fff", cursor: "pointer", fontSize: 13, color: C.gray600, display: "flex", alignItems: "center", gap: 6 }}
        >
          <ArrowLeft size={14} /> Back
        </button>

        <div style={{ height: 20, width: 1, background: C.gray200 }} />

        <span style={{ fontSize: 13, color: C.gray500 }}>Template:</span>
        <select
          value={selectedTemplate.id}
          onChange={(e) => setSelectedTemplate(TEMPLATES.find((t) => t.id === +e.target.value))}
          style={{ padding: "6px 10px", borderRadius: 7, border: `1px solid ${C.gray200}`, fontSize: 13, color: C.gray700 }}
        >
          {TEMPLATES.map((t) => (
            <option key={t.id} value={t.id}>
              {t.name}{t.pro ? " 🔒" : ""}
            </option>
          ))}
        </select>

        <div style={{ height: 20, width: 1, background: C.gray200 }} />

        {/* View Toggle */}
        <div style={{ display: "flex", borderRadius: 7, overflow: "hidden", border: `1px solid ${C.gray200}` }}>
          {["split", "editor", "preview"].map((m) => (
            <button
              key={m}
              onClick={() => setPreviewMode(m)}
              style={{
                padding: "6px 12px",
                fontSize: 12,
                border: "none",
                cursor: "pointer",
                background: previewMode === m ? C.blue : "#fff",
                color:      previewMode === m ? "#fff" : C.gray600,
                textTransform: "capitalize",
              }}
            >
              {m}
            </button>
          ))}
        </div>

        <div style={{ flex: 1 }} />

        <span style={{ fontSize: 12, color: C.gray500 }}>
          {questions.length} Questions • {totalMarks} Marks
        </span>

        <button
          style={{ padding: "7px 14px", borderRadius: 7, border: `1px solid ${C.gray200}`, background: "#fff", cursor: "pointer", fontSize: 13, color: C.gray600, display: "flex", alignItems: "center", gap: 6 }}
        >
          <Save size={14} /> Save
        </button>

        <button
          onClick={canDownload ? onDownload : () => setShowPaywall(true)}
          style={{
            padding: "7px 16px",
            borderRadius: 7,
            border: "none",
            background: canDownload ? `linear-gradient(135deg,${C.navy},${C.blue})` : C.gray400,
            color: "#fff",
            cursor: "pointer",
            fontSize: 13,
            fontWeight: 600,
            display: "flex",
            alignItems: "center",
            gap: 6,
          }}
        >
          {canDownload ? <><Download size={14} /> Export PDF</> : <><Lock size={14} /> Locked</>}
        </button>
      </div>

      {/* Body */}
      <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>

        {/* Left: Question Editor */}
        {(previewMode === "split" || previewMode === "editor") && (
          <div
            style={{
              width: previewMode === "editor" ? "100%" : "50%",
              overflow: "auto",
              padding: 20,
              borderRight: previewMode !== "editor" ? `1px solid ${C.gray200}` : "none",
            }}
          >
            {/* Meta Form */}
            <div style={{ background: "#fff", borderRadius: 12, border: `1px solid ${C.gray200}`, padding: 20, marginBottom: 16 }}>
              <h4 style={{ fontSize: 14, fontWeight: 600, color: C.gray700, marginBottom: 14, display: "flex", alignItems: "center", gap: 8 }}>
                <Settings size={15} /> Paper Details
              </h4>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                {[
                  ["institute", "Institute Name"],
                  ["teacher",   "Teacher Name"],
                  ["subject",   "Subject"],
                  ["class",     "Class"],
                  ["marks",     "Max Marks"],
                  ["duration",  "Duration"],
                ].map(([k, l]) => (
                  <div key={k}>
                    <label style={{ fontSize: 11, color: C.gray500, display: "block", marginBottom: 4, textTransform: "uppercase", letterSpacing: 0.5 }}>
                      {l}
                    </label>
                    <input
                      value={meta[k]}
                      onChange={(e) => setMeta((m) => ({ ...m, [k]: e.target.value }))}
                      style={{ ...inputStyle, padding: "8px 12px", fontSize: 13 }}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Add Question Buttons */}
            <div style={{ display: "flex", gap: 8, marginBottom: 14, flexWrap: "wrap" }}>
              <span style={{ fontSize: 12, color: C.gray500, alignSelf: "center" }}>Add:</span>
              {[
                ["mcq",       "MCQ",        List],
                ["subjective","Subjective",  AlignLeft],
                ["truefalse", "True/False",  ToggleLeft],
              ].map(([type, label, Icon]) => (
                <button
                  key={type}
                  onClick={() => addQuestion(type)}
                  style={{ padding: "6px 12px", borderRadius: 7, border: `1px solid ${C.gray200}`, background: "#fff", cursor: "pointer", fontSize: 12, color: C.gray700, display: "flex", alignItems: "center", gap: 6 }}
                >
                  <Icon size={13} /> {label}
                </button>
              ))}
              <button
                style={{ padding: "6px 12px", borderRadius: 7, border: `1px solid ${C.gray200}`, background: "#fff", cursor: "pointer", fontSize: 12, color: C.gray700, display: "flex", alignItems: "center", gap: 6 }}
              >
                <Upload size={13} /> PDF Import
              </button>
            </div>

            {/* Question Cards */}
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {questions.map((q, i) => (
                <QuestionCard
                  key={q.id}
                  q={q}
                  index={i}
                  active={activeQ === q.id}
                  onFocus={() => setActiveQ(q.id)}
                  onChange={updateQ}
                  onDelete={deleteQ}
                />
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
              <div ref={previewRef}>
                <PaperPreview meta={meta} questions={questions} template={selectedTemplate} />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ── Question Card ──────────────────────────────────────────────────────────────
function QuestionCard({ q, index, active, onFocus, onChange, onDelete }) {
  const typeColors  = { mcq: C.blue, subjective: C.green, truefalse: C.purple };
  const typeLabels  = { mcq: "MCQ", subjective: "Subjective", truefalse: "True/False" };
  const color       = typeColors[q.type];

  return (
    <div
      onClick={onFocus}
      style={{
        background: "#fff",
        borderRadius: 12,
        border: `1.5px solid ${active ? C.mid : C.gray200}`,
        padding: 16,
        transition: "all .2s",
        boxShadow: active ? "0 0 0 3px rgba(43,108,176,0.1)" : "none",
      }}
    >
      {/* Header row */}
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
        <GripVertical size={14} color={C.gray400} style={{ cursor: "grab" }} />
        <span style={{ width: 22, height: 22, borderRadius: 6, background: color + "15", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, color }}>
          {index + 1}
        </span>
        <span style={{ fontSize: 11, padding: "2px 8px", borderRadius: 100, background: color + "15", color, fontWeight: 600 }}>
          {typeLabels[q.type]}
        </span>
        <div style={{ flex: 1 }} />
        <label style={{ fontSize: 11, color: C.gray500 }}>Marks:</label>
        <input
          type="number"
          value={q.marks}
          onChange={(e) => onChange(q.id, { marks: +e.target.value })}
          style={{ width: 44, padding: "3px 6px", borderRadius: 5, border: `1px solid ${C.gray200}`, fontSize: 12, textAlign: "center" }}
        />
        <button
          onClick={() => onDelete(q.id)}
          style={{ background: "none", border: "none", cursor: "pointer", color: C.gray400, display: "flex" }}
        >
          <Trash2 size={14} />
        </button>
      </div>

      {/* Question text */}
      <textarea
        value={q.text}
        onChange={(e) => onChange(q.id, { text: e.target.value })}
        placeholder="Type question… Use $...$ for inline LaTeX or $$...$$ for display math"
        style={{
          width: "100%", padding: "8px 10px", borderRadius: 8,
          border: `1px solid ${C.gray200}`, fontSize: 13, color: C.gray700,
          minHeight: 72, resize: "vertical",
          fontFamily: "'JetBrains Mono', monospace",
          outline: "none",
        }}
      />

      {/* MCQ Options */}
      {q.type === "mcq" && q.options && (
        <div style={{ marginTop: 10, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
          {q.options.map((opt, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ fontSize: 12, fontWeight: 600, color: C.gray500, width: 16 }}>
                {String.fromCharCode(65 + i)}.
              </span>
              <input
                value={opt}
                onChange={(e) => {
                  const opts = [...q.options];
                  opts[i] = e.target.value;
                  onChange(q.id, { options: opts });
                }}
                style={{ flex: 1, padding: "5px 8px", borderRadius: 6, border: `1px solid ${C.gray200}`, fontSize: 12 }}
              />
            </div>
          ))}
        </div>
      )}

      {/* True/False */}
      {q.type === "truefalse" && (
        <div style={{ marginTop: 10, display: "flex", gap: 10 }}>
          {["true", "false"].map((v) => (
            <button
              key={v}
              onClick={() => onChange(q.id, { answer: v })}
              style={{
                padding: "5px 16px", borderRadius: 7,
                border: `1px solid ${q.answer === v ? C.purple : C.gray200}`,
                background: q.answer === v ? C.purple + "15" : "#fff",
                color: q.answer === v ? C.purple : C.gray600,
                cursor: "pointer", fontSize: 12,
                fontWeight: q.answer === v ? 600 : 400,
              }}
            >
              {v === "true" ? "✓ True" : "✗ False"}
            </button>
          ))}
        </div>
      )}

      {/* Image Upload */}
      <div style={{ marginTop: 10 }}>
        <button
          style={{ padding: "4px 10px", borderRadius: 6, border: `1px dashed ${C.gray300}`, background: "#fff", cursor: "pointer", fontSize: 11, color: C.gray500, display: "flex", alignItems: "center", gap: 4 }}
        >
          <Image size={11} /> Add Diagram / Image
        </button>
      </div>
    </div>
  );
}
