# ShikshaSetu — AI-Powered Question Paper Builder
### Version 2.0 (Combined — Kal + Aaj)

---

## 📁 Project Structure

```
shikshasetu/
├── public/
│   └── index.html
├── src/
│   ├── App.jsx                  ← Entry point
│   ├── index.js
│   ├── index.css
│   ├── ShikshaSetu.jsx          ← 🆕 Main app (v2 with AI Tools)
│   ├── constants.js
│   ├── components/
│   │   ├── Auth.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Editor.jsx           ← PDF Import button
│   │   ├── Landing.jsx
│   │   ├── Library.jsx
│   │   ├── MathText.jsx
│   │   ├── PaperPreview.jsx
│   │   ├── Pricing.jsx
│   │   ├── Sidebar.jsx          ← AI Tools menu added
│   │   ├── Templates.jsx
│   │   └── Topbar.jsx
│   ├── hooks/
│   │   ├── useKaTeX.js
│   │   └── usePdfExport.js
│   └── lib/
│       └── supabase.js
├── .env.example                 ← Supabase keys template
├── .gitignore
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── shikshasetu_schema.sql       ← 🆕 Database tables SQL
└── ShikshaSetu_Setup_Guide.md   ← 🆕 Full setup guide (Hindi+English)
```

---

## 🆕 Aaj ke Updates (v2.0)
- ✅ AI Tools Page added (PDF→PPT, PDF→Layout, PDF→LaTeX, Photo→LaTeX)
- ✅ Sidebar mein "AI Tools" menu item
- ✅ Database schema SQL file
- ✅ Full setup guide (Hindi + English)

## 🚀 Quick Start
```bash
npm install
# .env file banao (.env.example dekho)
npm start
```

## 📖 Setup Guide
Dekho: `ShikshaSetu_Setup_Guide.md`
