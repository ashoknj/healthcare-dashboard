# Healthcare Dataset Overview Dashboard

A professional, interactive analytics dashboard built with React + Recharts that visualizes 55,500 patient records across 6 medical conditions. The dashboard features a dark navy "Vital Signs" design inspired by hospital monitoring systems.

## Features

- **55,500 Patient Records** — Complete dataset with zero missing values
- **6 Medical Conditions** — Arthritis, Diabetes, Hypertension, Obesity, Cancer, Asthma
- **5 Interactive Sections**:
  - **Overview** — Key metrics and disease distribution
  - **Demographics** — Age, gender, blood type analysis
  - **Clinical** — Admission types, test results, medications
  - **Financial** — Billing analysis and insurance breakdown
  - **Timeline** — Monthly admission trends (2019–2024)
- **15+ Interactive Charts** — Bar, pie, area, and composite charts
- **Animated KPI Counters** — Smooth number animations on page load
- **Responsive Design** — Works on desktop, tablet, and mobile
- **Dark Theme** — Professional navy (`#0F1B2D`) with teal accents (`#06B6D4`)

## Running Locally

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- [pnpm](https://pnpm.io/installation) (recommended) — or npm / yarn

### Steps

```bash
# 1. Clone the repository
git clone https://github.com/ashoknj/healthcare-dashboard.git
cd healthcare-dashboard

# 2. Install dependencies
pnpm install

# 3. Start the development server
pnpm dev
```

Open your browser to **http://localhost:3000**

> If port 3000 is already in use, Vite will automatically pick the next available port and print the URL in the terminal.

### Using npm instead of pnpm

```bash
npm install
npm run dev
```

### Windows shortcut

Double-click `START_DASHBOARD.bat` — it handles everything automatically.

## Available Commands

```bash
pnpm dev        # Start dev server with hot reload
pnpm build      # Build for production
pnpm preview    # Preview the production build locally
pnpm check      # TypeScript type check
pnpm format     # Format code with Prettier
```

## Project Structure

```
healthcare-dashboard/
├── client/
│   └── src/
│       ├── pages/
│       │   └── Home.tsx        ← Main dashboard (all charts & data)
│       ├── components/         ← Reusable UI components (shadcn/ui)
│       ├── App.tsx             ← App routing & theme
│       ├── index.css           ← Global styles & Vital Signs theme
│       └── main.tsx            ← React entry point
├── server/
│   └── index.ts                ← Express server (serves static files)
├── shared/                     ← Shared types
├── package.json
├── vite.config.ts
└── tsconfig.json
```

## Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| React | 19 | UI framework |
| Recharts | 2.15 | Interactive charts |
| Tailwind CSS | 4 | Utility-first styling |
| Vite | 7 | Build tool & dev server |
| TypeScript | 5.6 | Type safety |
| shadcn/ui | — | UI component library |
| Express | 4 | Production server |

## Dataset Overview

| Metric | Value |
|---|---|
| Total Records | 55,500 |
| Date Range | May 2019 – April 2024 |
| Medical Conditions | 6 (~9,200 each) |
| Age Range | 13–89 years (mean: 51.5) |
| Gender Split | 50% Male / 50% Female |
| Blood Types | All 8 types |
| Admission Types | Elective, Urgent, Emergency |
| Insurance Providers | 5 (Cigna, Medicare, UnitedHealthcare, Blue Cross, Aetna) |
| Avg Billing | $25,539 |
| Avg Length of Stay | 15.5 days |

## Deployment

### Vercel (recommended)

1. Push to GitHub
2. Go to [vercel.com](https://vercel.com), import the repository
3. Deploy — no additional configuration needed

### Netlify

```bash
pnpm build
# Deploy the dist/ folder
```

## Troubleshooting

| Issue | Solution |
|---|---|
| `pnpm: command not found` | Run `npm install -g pnpm` or use `npm install` instead |
| Port already in use | Vite auto-selects the next port; check the terminal output |
| Module not found errors | Delete `node_modules` and re-run `pnpm install` |
| Charts not rendering | Hard-refresh the browser (Ctrl+Shift+R) |

## License

MIT
