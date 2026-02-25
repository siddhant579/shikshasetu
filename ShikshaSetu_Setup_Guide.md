# 🚀 ShikshaSetu v2 — Complete Setup Guide
### Supabase + VS Code mein run karne ka poora tarika

---

## 📦 STEP 1 — Software Install Karo (Ek baar)

Pehle in dono ko apne computer mein install karo:

| Software | Download Link | Kyun chahiye |
|---|---|---|
| **Node.js** | https://nodejs.org (LTS version) | React run karne ke liye |
| **VS Code** | https://code.visualstudio.com | Code editor |

> ✅ Node.js install ke baad Terminal mein check karo:
> ```
> node -v
> npm -v
> ```
> Dono version numbers dikhne chahiye.

---

## 🗂️ STEP 2 — Project Setup karo VS Code mein

VS Code kholo, phir **Terminal → New Terminal** (ya `Ctrl + `` ` ``)

```bash
# 1. React app banao
npx create-react-app shikshasetu

# 2. Folder mein jao
cd shikshasetu

# 3. Saari libraries ek saath install karo
npm install lucide-react @supabase/supabase-js katex html2canvas jspdf pdfjs-dist
```

> ⏳ Thoda time lagega — 2-3 minutes. Internet chahiye.

---

## 📁 STEP 3 — ShikshaSetu.jsx file copy karo

1. Download ki hui **ShikshaSetu.jsx** file ko copy karo
2. VS Code mein `src/` folder mein paste karo
3. `src/App.js` file kholo aur **sab kuch delete** karke yeh likho:

```js
import ShikshaSetu from './ShikshaSetu';
export default function App() { return <ShikshaSetu />; }
```

---

## 🟢 STEP 4 — App Start Karo

```bash
npm start
```

Browser mein automatically `http://localhost:3000` khul jayega.
**ShikshaSetu chal raha hai! 🎉**

---

## ☁️ STEP 5 — Supabase Setup (Auth + Database)

> Supabase = free backend. Login, user data, papers store karne ke liye.

### 5.1 — Account banao
1. Jao: **https://supabase.com**
2. **Start for Free** → GitHub se sign in karo
3. **New Project** banao → naam do: `shikshasetu`
4. Password set karo (yaad rakhna!) → **Create Project**

### 5.2 — Keys copy karo
Project ban jaane ke baad:
- Left sidebar → **Settings** ⚙️ → **API**
- Copy karo:
  - `Project URL` → `https://xxxx.supabase.co`
  - `anon public key` → `eyJhbGci...`

### 5.3 — `.env` file banao
VS Code mein project root mein (shikshasetu/ folder mein) ek file banao:

**Filename:** `.env`

```
REACT_APP_SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
REACT_APP_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.YOUR_KEY_HERE
```

> ⚠️ `.env` file kabhi bhi GitHub par push mat karo!

### 5.4 — Database Tables banao
Supabase → Left sidebar → **SQL Editor** → New Query → yeh paste karo:

```sql
-- Users table
create table profiles (
  id uuid references auth.users primary key,
  name text,
  email text,
  is_pro boolean default false,
  credits integer default 3,
  created_at timestamp default now()
);

-- Papers table
create table papers (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references profiles(id),
  title text,
  subject text,
  class text,
  template_id integer,
  questions jsonb,
  meta jsonb,
  created_at timestamp default now()
);

-- Enable Row Level Security
alter table profiles enable row level security;
alter table papers enable row level security;

-- Policies
create policy "Users can read own profile" on profiles
  for select using (auth.uid() = id);

create policy "Users can update own profile" on profiles
  for update using (auth.uid() = id);

create policy "Users can read own papers" on papers
  for select using (auth.uid() = user_id);

create policy "Users can insert own papers" on papers
  for insert with check (auth.uid() = user_id);
```

**Run Query** button dabao → Done ✅

### 5.5 — Google Auth Enable Karo (Optional)
Supabase → **Authentication** → **Providers** → **Google** → Enable karo

---

## 🔌 STEP 6 — Supabase ko App se Connect Karo

`src/` folder mein ek file banao:

**Filename:** `src/supabase.js`

```js
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.REACT_APP_SUPABASE_URL
const supabaseKey = process.env.REACT_APP_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseKey)
```

---

## 🔄 STEP 7 — App Restart Karo

`.env` file banane ke baad **restart zaroori hai:**

```bash
# Terminal mein Ctrl+C dabao (app band karo)
# Phir:
npm start
```

---

## 📋 Saare Commands — Quick Reference

```bash
# Pehli baar setup
npx create-react-app shikshasetu
cd shikshasetu
npm install lucide-react @supabase/supabase-js katex html2canvas jspdf pdfjs-dist

# Roz run karne ke liye
cd shikshasetu
npm start

# Build (production ke liye)
npm run build
```

---

## 🐛 Common Errors aur Solutions

| Error | Solution |
|---|---|
| `npm not found` | Node.js install nahi hua, dobara karo |
| `Module not found: lucide-react` | `npm install lucide-react` run karo |
| `Invalid hook call` | React version mismatch — `npm install react@18 react-dom@18` |
| Port 3000 busy | `npm start -- --port 3001` |
| Supabase error 401 | `.env` file mein keys check karo, app restart karo |
| White screen | Browser Console kholo (F12) → error dekho |

---

## 📁 Final Folder Structure

```
shikshasetu/
├── public/
│   └── index.html
├── src/
│   ├── App.js              ← 3 lines only
│   ├── index.js            ← Default
│   ├── ShikshaSetu.jsx     ← Main app (downloaded file)
│   └── supabase.js         ← Supabase client
├── .env                    ← Secret keys (NEVER share)
└── package.json
```

---

## ✅ Checklist

- [ ] Node.js install kiya
- [ ] VS Code install kiya
- [ ] `npx create-react-app shikshasetu` run kiya
- [ ] `npm install` saari libraries ke saath run kiya
- [ ] `ShikshaSetu.jsx` copy ki `src/` mein
- [ ] `App.js` update kiya
- [ ] `npm start` se app chala
- [ ] Supabase account banaya
- [ ] `.env` file banai with keys
- [ ] SQL run kiya tables banane ke liye
- [ ] `src/supabase.js` banaya
- [ ] App restart kiya

---

> 💡 **Tip:** VS Code mein **"ES7+ React/Redux snippets"** extension install karo — coding bahut fast ho jati hai!

> 🆘 **Problem aaye toh:** Error message copy karke poochho — help milegi!
