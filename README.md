# Modern Finance Dashboard

A production-grade, highly polished Finance Dashboard built for maximum user experience and seamless financial tracking.

## 🧱 Tech Stack
- **React 19 & Vite**: Ultra-fast build tool and modern rendering.
- **Tailwind CSS v3**: Precision styling with a specialized dark/light color palette.
- **Zustand**: Lightweight global state management (persisted to LocalStorage).
- **Recharts**: Beautiful, fully responsive SVG charts.
- **Framer Motion**: Fluid modal and page transitions.
- **Lucide React**: Crisp, modern iconography.

## 🚀 Features
- **Dashboard Overview**: Macro-level metrics, income vs. expense balance charting.
- **Smart Insights**: Automatically highlights top spending categories and summaries.
- **Transactions Management**: Fully searchable, filterable, and sortable unified data table.
- **Role-Based Access**: Switch seamlessly between **Admin** (can add/edit/delete) and **Viewer** (read-only mode).
- **Persistence**: Transactions and UI theme are preserved in your browser's local storage.
- **CSV Export**: Export your transactions database in one click.

## 📁 Architecture
`src/components/ui/` - Abstracted UI primitives (Cards, Buttons, Modals, Inputs).
`src/components/layout/` - Shell components combining Sidebar and Topbar.
`src/store/` - Zustand application state including actions and filters.
`src/pages/` - Composed views that stitch together subcomponents.

## ⚙️ Installation

1. Install dependencies
```bash
npm install
```

2. Start the development server
```bash
npm run dev
```

3. Build for production
```bash
npm run build
```
