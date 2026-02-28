# 🇰🇪 NASHAA BINGWA SERVICES
### [ Aisha Abdallah ] · Till: 4467384 · +254 798 970 377

---

## 📁 PROJECT STRUCTURE

```
nashaa-bingwa/
├── src/
│   ├── App.jsx                    ← Full React website
│   └── main.jsx                   ← Entry point
├── public/
│   └── hero.png                   ← Hero photo
├── api/
│   └── stk-push.js                ← Backend for VERCEL
├── functions/
│   └── api/
│       └── stk-push.js            ← Backend for CLOUDFLARE
├── netlify/
│   └── functions/
│       └── stk-push.mjs           ← Backend for NETLIFY
├── index.html
├── package.json
├── vite.config.js
├── netlify.toml                   ← Netlify config
└── vercel.json                    ← Vercel config
```

---

## ✅ STEP 1 — INSTALL & BUILD

Open VSCode terminal inside the `nashaa-bingwa` folder and run:

```bash
npm install
npm run build
```

A `dist` folder will be created ✅

---

## 🚀 STEP 2 — DEPLOY (Pick ANY Platform)

---

### 🟢 OPTION A — Netlify (Recommended)

1. Go to **netlify.com** → Sign up FREE
2. Click **"Add new site"** → **"Deploy manually"**
3. **Drag and drop the entire `nashaa-bingwa` FOLDER** (not just dist!)
4. Netlify builds it automatically
5. Your site is live at: `https://nashaa-bingwa.netlify.app` ✅

> ⚠️ On Netlify drag the WHOLE project folder — not just dist

---

### 🔵 OPTION B — Vercel

1. Go to **vercel.com** → Sign up FREE
2. Click **"Add New Project"**
3. Click **"Upload"** tab
4. **Drag and drop the entire `nashaa-bingwa` FOLDER**
5. Vercel detects Vite automatically and builds it
6. Your site is live at: `https://nashaa-bingwa.vercel.app` ✅

> ⚠️ On Vercel drag the WHOLE project folder — not just dist

---

### 🟠 OPTION C — Cloudflare Pages

1. Go to **pages.cloudflare.com** → Sign up FREE
2. Click **"Create a Project"** → **"Upload Assets"**
3. **Drag and drop the entire `nashaa-bingwa` FOLDER**
4. Cloudflare builds it automatically
5. Your site is live at: `https://nashaa-bingwa.pages.dev` ✅

> ⚠️ On Cloudflare drag the WHOLE project folder — not just dist

---

## ⚙️ HOW THE BACKEND WORKS

The project has 3 backend files — one for each platform.
Whichever platform you deploy to, it automatically uses the right one:

| Platform | Backend File Used |
|----------|------------------|
| Netlify | `netlify/functions/stk-push.mjs` |
| Vercel | `api/stk-push.js` |
| Cloudflare | `functions/api/stk-push.js` |

The frontend always calls `/api/stk-push` and each platform handles it automatically. **No extra setup needed!** ✅

---

## 🧪 TESTING

After deploying, test with:
- **Phone number:** `0708374149` (Safaricom sandbox test number)
- **Any bundle** from the website
- You should see: `"ResponseCode": "0"` — Success! ✅

---

## 💰 GOING LIVE (Real Money)

When Safaricom approves your Go Live request:

1. Open ALL 3 backend files and change:
```
FROM: https://sandbox.safaricom.co.ke
TO:   https://api.safaricom.co.ke
```

2. Run `npm run build` again
3. Re-upload to your hosting platform ✅

---

## 📋 BUNDLE LIST

| Bundle | Validity | Price | Type |
|--------|----------|-------|------|
| 1.25GB | Till Midnight | KES 55 | 🔒 Once/day |
| 250MB  | 24 Hours | KES 20 | 🔒 Once/day |
| 1GB    | 1 Hour | KES 19 | 🔒 Once/day |
| 1.5GB  | 3 Hours | KES 50 | 🔒 Once/day |
| 1GB    | 24 Hours | KES 99 | 🔒 Once/day |
| 350MB  | 7 Days | KES 49 | 🔒 Once/day |
| 1GB    | 1 Hour | KES 22 | 🔓 Multi-buy |
| 1.5GB  | 3 Hours | KES 52 | 🔓 Multi-buy |
| 2GB    | 24 Hours | KES 110 | 🔓 Multi-buy |
| 45 Mins | 3 Hours | KES 23 | 🔓 Multi-buy |
| 50 Mins | Till Midnight | KES 51 | 🔓 Multi-buy |
| 20 SMS | Daily | KES 5 | 🔓 Multi-buy |
| 200 SMS | Daily | KES 10 | 🔓 Multi-buy |
| 100 SMS | Weekly | KES 21 | 🔓 Multi-buy |
| 1,000 SMS | Weekly | KES 30 | 🔓 Multi-buy |

---

## 📞 BUSINESS DETAILS

```
Business : Nashaa Bingwa Services
Owner    : Aisha Abdallah
Till     : 4467384
Phone    : +254 798 970 377
```

*© 2025 Nashaa Bingwa Services · Powered by M-Pesa STK Push*
