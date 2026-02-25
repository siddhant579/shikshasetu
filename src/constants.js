// ─── Color Palette ────────────────────────────────────────────────────────────
export const C = {
  navy:    "#0f2347",
  blue:    "#1a365d",
  mid:     "#2b6cb0",
  light:   "#4299e1",
  sky:     "#ebf8ff",
  white:   "#ffffff",
  gray50:  "#f8fafc",
  gray100: "#f1f5f9",
  gray200: "#e2e8f0",
  gray300: "#cbd5e0",
  gray400: "#94a3b8",
  gray500: "#64748b",
  gray600: "#475569",
  gray700: "#334155",
  gray800: "#1e293b",
  gray900: "#0f172a",
  accent:  "#f6ad55",
  green:   "#38a169",
  red:     "#e53e3e",
  purple:  "#805ad5",
};

// ─── Templates ────────────────────────────────────────────────────────────────
export const TEMPLATES = [
  { id: 1,  name: "CBSE Board Style",      icon: "📋", desc: "Standard CBSE format with sections A, B, C",          color: "#1a365d", accent: "#2b6cb0", pro: false },
  { id: 2,  name: "JEE Mock Test",         icon: "🎯", desc: "4 sections, negative marking, 3hr format",            color: "#742a2a", accent: "#c53030", pro: false },
  { id: 3,  name: "Weekly Class Test",      icon: "📝", desc: "Quick 30-min MCQ focused test",                       color: "#276749", accent: "#38a169", pro: false },
  { id: 4,  name: "NEET Biology Style",    icon: "🧬", desc: "Medical entrance style with diagrams",                 color: "#553c9a", accent: "#805ad5", pro: false },
  { id: 5,  name: "Colorful Kid-Friendly", icon: "🌈", desc: "Bright colors for junior classes",                    color: "#c05621", accent: "#ed8936", pro: false },
  { id: 6,  name: "Formal Collegiate",     icon: "🏛️", desc: "University exam formal format",                       color: "#2d3748", accent: "#4a5568", pro: false },
  { id: 7,  name: "Half-Yearly Exam",      icon: "📅", desc: "Comprehensive term-end format",                       color: "#234e52", accent: "#319795", pro: true  },
  { id: 8,  name: "Assignment Sheet",      icon: "📄", desc: "Homework & assignment template",                      color: "#44337a", accent: "#6b46c1", pro: true  },
  { id: 9,  name: "Practice Worksheet",    icon: "✏️", desc: "Drill practice with answer spaces",                   color: "#2c5282", accent: "#3182ce", pro: true  },
  { id: 10, name: "Olympiad Format",       icon: "🏆", desc: "Competition-style MCQ layout",                        color: "#744210", accent: "#d69e2e", pro: true  },
  { id: 11, name: "Pro Custom Canvas",     icon: "🎨", desc: "Full drag-and-drop customization",                    color: "#1a202c", accent: "#718096", pro: true, custom: true },
];

// ─── Sample Questions ──────────────────────────────────────────────────────────
export const SAMPLE_QUESTIONS = [
  {
    id: 1,
    type: "mcq",
    text: "A particle moves with velocity $v = 3t^2 - 2t + 1$ m/s. Find the acceleration at $t = 2$ s.",
    marks: 2,
    options: ["10 m/s²", "11 m/s²", "12 m/s²", "13 m/s²"],
    answer: "a",
    image: null,
  },
  {
    id: 2,
    type: "subjective",
    text: "Derive the expression for electric field intensity due to an infinite line charge. $$E = \\frac{\\lambda}{2\\pi\\epsilon_0 r}$$",
    marks: 5,
    image: null,
  },
  {
    id: 3,
    type: "truefalse",
    text: "The work done by a conservative force in a closed loop is always zero.",
    marks: 1,
    answer: "true",
    image: null,
  },
];

// ─── Mock Papers ───────────────────────────────────────────────────────────────
export const MOCK_PAPERS = [
  { id: 1, title: "Physics Unit Test - Class 12",  subject: "Physics",      date: "2025-01-15", questions: 25, template: "JEE Mock Test",    downloads: 3 },
  { id: 2, title: "Chemistry Chapter 6 Test",      subject: "Chemistry",    date: "2025-01-20", questions: 20, template: "Weekly Class Test", downloads: 1 },
  { id: 3, title: "Math Annual Exam Paper",         subject: "Mathematics",  date: "2025-01-25", questions: 30, template: "CBSE Board Style",  downloads: 0 },
];

// ─── Shared Input Style ────────────────────────────────────────────────────────
export const inputStyle = {
  padding:     "12px 16px",
  borderRadius: 10,
  border:      `1.5px solid #e2e8f0`,
  fontSize:    15,
  width:       "100%",
  outline:     "none",
  color:       "#1e293b",
  fontFamily:  "'DM Sans', sans-serif",
  transition:  "border-color .2s",
  background:  "#fff",
};
