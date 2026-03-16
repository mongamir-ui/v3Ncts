# Number Cruncher Tax Specialist

Professional accounting, taxation, and compliance solutions website for Number Cruncher Tax Specialist — Kokstad, South Africa.

## Tech Stack

- React 19 + TypeScript
- Vite 6
- Tailwind CSS v4
- Wouter (routing)
- Radix UI (accessible components)
- Intersection Observer (scroll animations)

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Install & Run

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

The output is in the `dist/` folder — ready to upload or deploy.

### Preview Production Build

```bash
npm run preview
```

---

## Deploying to Vercel

### Option 1 — Vercel Dashboard (Recommended)

1. Push this folder to a GitHub repository
2. Go to [vercel.com](https://vercel.com) and click **"Add New Project"**
3. Import your GitHub repository
4. Vercel auto-detects Vite — leave all settings as default
5. Click **Deploy** — done!

The included `vercel.json` handles SPA routing so page refreshes work correctly.

### Option 2 — Vercel CLI

```bash
npm install -g vercel
vercel
```

---

## Folder Structure

```
├── public/
│   ├── director.jpg        # Director portrait
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Services.tsx
│   │   ├── Compliance.tsx
│   │   ├── Contact.tsx
│   │   ├── Footer.tsx
│   │   ├── WhatsAppButton.tsx
│   │   └── ui/             # Radix UI / shadcn components
│   ├── hooks/
│   │   └── use-scroll-animation.ts
│   ├── pages/
│   │   └── Home.tsx
│   ├── lib/
│   │   └── utils.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── vite.config.ts
├── tsconfig.json
├── vercel.json
└── package.json
```

---

## Contact Information

- **Phone:** 064 894 5327
- **Email:** siwapostfast@gmail.com
- **Address:** 71 Hawthorne Street, Kokstad, 4700, South Africa
