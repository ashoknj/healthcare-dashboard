# Healthcare Dashboard — Windows Local Setup Guide

This guide will help you run the Healthcare Dataset Overview Dashboard on your Windows laptop.

## Prerequisites

Before starting, ensure you have the following installed on your Windows machine:

### 1. Node.js & npm
- **Download**: https://nodejs.org/ (LTS version recommended, e.g., 20.x or 22.x)
- **Verify installation**: Open PowerShell or Command Prompt and run:
  ```bash
  node --version
  npm --version
  ```
  You should see version numbers like `v20.x.x` and `10.x.x`.

### 2. Git (Optional but recommended)
- **Download**: https://git-scm.com/download/win
- This makes cloning and version control easier, but you can also manually download files.

---

## Installation Steps

### Step 1: Get the Project Files

**Option A: Using Git (Recommended)**
```bash
git clone <repository-url>
cd healthcare-dashboard
```

**Option B: Manual Download**
1. Download the project files as a ZIP
2. Extract to a folder on your computer, e.g., `C:\Users\YourName\healthcare-dashboard`
3. Open PowerShell or Command Prompt
4. Navigate to the folder:
   ```bash
   cd C:\Users\YourName\healthcare-dashboard
   ```

### Step 2: Install Dependencies

From the project root directory, run:
```bash
npm install
```

This will install all required packages (React, Recharts, Tailwind CSS, Vite, etc.). This may take 2-5 minutes.

**Windows Tip**: If you encounter permission errors, try running PowerShell as Administrator.

### Step 3: Start the Development Server

```bash
npm run dev
```

You should see output like:
```
➜  Local:   http://localhost:5173/
➜  Network: http://192.168.x.x:5173/
```

### Step 4: Open in Browser

- Open your web browser (Chrome, Firefox, Edge, etc.)
- Navigate to: **http://localhost:5173/**
- The dashboard should load with the dark navy theme and all interactive charts

---

## Project Structure

```
healthcare-dashboard/
├── client/
│   ├── src/
│   │   ├── pages/
│   │   │   └── Home.tsx          ← Main dashboard component
│   │   ├── App.tsx               ← App routing & theme setup
│   │   ├── index.css             ← Global styles & Vital Signs theme
│   │   └── main.tsx              ← React entry point
│   ├── index.html                ← HTML template
│   └── public/                   ← Static assets
├── package.json                  ← Dependencies & scripts
├── tailwind.config.ts            ← Tailwind CSS configuration
├── vite.config.ts                ← Vite build configuration
└── tsconfig.json                 ← TypeScript configuration
```

---

## Key Files Explained

### `client/src/pages/Home.tsx` (Main Dashboard)
- Contains all 55,500 patient data points
- Defines 5 sections: Overview, Demographics, Clinical, Financial, Timeline
- Uses Recharts for interactive visualizations
- Implements animated KPI counters and hover tooltips

### `client/src/index.css` (Design System)
- **"Vital Signs"** dark navy theme (#0F1B2D base)
- Teal-cyan accent color (#06B6D4)
- 6 disease-specific colors for charts
- Space Grotesk (headings) + Inter (body) typography

### `package.json` (Dependencies)
Key packages:
- **React 19** — UI framework
- **Recharts 2.15** — Interactive charts
- **Tailwind CSS 4** — Utility-first styling
- **Vite 7** — Fast build tool
- **TypeScript** — Type safety

---

## Common Tasks

### View the Dashboard
```bash
npm run dev
# Then open http://localhost:5173/
```

### Build for Production
```bash
npm run build
```
This creates an optimized `dist/` folder ready for deployment.

### Format Code
```bash
npm run format
```

### Type Check
```bash
npm run check
```

---

## Troubleshooting

### Issue: "npm: command not found"
**Solution**: Node.js is not installed or not in your PATH. Reinstall Node.js and restart PowerShell/Command Prompt.

### Issue: Port 5173 already in use
**Solution**: Another app is using port 5173. Either:
- Close the other app
- Or specify a different port:
  ```bash
  npm run dev -- --port 3000
  ```
  Then open http://localhost:3000/

### Issue: Charts not rendering
**Solution**: 
- Clear browser cache (Ctrl+Shift+Delete)
- Restart the dev server (Ctrl+C, then `npm run dev`)
- Ensure you're on the latest Node.js version

### Issue: Slow performance
**Solution**:
- Close unnecessary browser tabs
- Ensure your laptop has at least 4GB RAM available
- Try a different browser (Chrome is usually fastest)

---

## Customization

### Change the Theme
Edit `client/src/index.css` to modify:
- `--background` — Main background color
- `--primary` / `--accent` — Highlight colors
- `--disease-*` — Disease-specific colors

### Add More Data
1. Update the data arrays in `client/src/pages/Home.tsx`
2. Add new chart components using Recharts
3. Restart the dev server

### Modify Charts
All charts use Recharts. Examples:
```tsx
<BarChart data={diseaseData} ...>
  <Bar dataKey="count" fill="#06B6D4" />
</BarChart>
```

---

## Deployment Options

Once you're ready to share the dashboard:

### Option 1: Vercel (Easiest)
1. Push your code to GitHub
2. Go to https://vercel.com/
3. Import your GitHub repository
4. Deploy with one click

### Option 2: Netlify
1. Push code to GitHub
2. Go to https://netlify.com/
3. Connect your repository
4. Automatic deployments on every push

### Option 3: Manual Server
```bash
npm run build
# Upload the `dist/` folder to any web server
```

---

## Support & Resources

- **React Docs**: https://react.dev/
- **Recharts Docs**: https://recharts.org/
- **Tailwind CSS**: https://tailwindcss.com/
- **Vite Guide**: https://vitejs.dev/

---

## Next Steps

1. ✅ Install Node.js
2. ✅ Run `npm install`
3. ✅ Run `npm run dev`
4. ✅ Open http://localhost:5173/
5. ✅ Explore the dashboard and charts
6. 🎨 Customize colors/data as needed
7. 🚀 Deploy when ready

Enjoy your healthcare analytics dashboard! 🏥📊
