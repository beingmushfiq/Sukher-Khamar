<div align="center">

# 🌿 Sukher Khamar
### *শুখের খামার — Bangladesh's Premier Halal Agricultural Investment Platform*

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" />
  <img src="https://img.shields.io/badge/TypeScript-6.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" />
  <img src="https://img.shields.io/badge/Vite-8.0-646CFF?style=for-the-badge&logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/Framer_Motion-12-FF0055?style=for-the-badge&logo=framer&logoColor=white" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/License-MIT-green?style=flat-square" />
  <img src="https://img.shields.io/badge/Status-Active_Development-brightgreen?style=flat-square" />
  <img src="https://img.shields.io/badge/Halal-Certified_🌿-2d6946?style=flat-square" />
</p>

<br />

> **Invest in Nature, Grow Your Prosperity.**
>
> A comprehensive digital ecosystem connecting ethical investors with sustainable agricultural opportunities across Bangladesh — fully Shariah-compliant, technology-driven, and community-first.

</div>

---

## 📖 Table of Contents

- [✨ Overview](#-overview)
- [🎯 Key Features](#-key-features)
- [🏗️ Architecture](#️-architecture)
- [🗂️ Project Structure](#️-project-structure)
- [🛠️ Tech Stack](#️-tech-stack)
- [🚀 Getting Started](#-getting-started)
- [⚙️ Configuration](#️-configuration)
- [📱 Pages & Routes](#-pages--routes)
- [🎨 Design System](#-design-system)
- [📊 Dashboard](#-dashboard)
- [🔗 API Integration](#-api-integration)
- [🌐 Deployment](#-deployment)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)

---

## ✨ Overview

**Sukher Khamar** (Bangla: শুখের খামার, meaning *"Farm of Happiness"*) is Bangladesh's first comprehensive Halal agricultural investment digital platform. It bridges the gap between ethical investors and sustainable farmland projects—from organic dairy and livestock to agro-tourism and renewable energy initiatives in rural Bangladesh.

The platform operates on a **profit-sharing (Mudarabah) model**, fully compliant with Islamic finance principles, delivering 18–25% annual returns backed by real, tangible physical assets. No interest (Riba). No speculation. Pure, earth-grounded growth.

```
🌱 Real Assets   →   📈 Ethical Returns   →   🌍 Social Impact
```

---

## 🎯 Key Features

### 🏦 Investment Platform
- **Halal-Compliant Profit Sharing** — Mudarabah & Musharakah structures, zero Riba
- **Live Funding Progress** — Real-time project funding dashboards with animated progress bars
- **Interactive ROI Calculator** — Memoized, performance-optimized return projections
- **Multi-Category Projects** — Livestock, Crops, Tourism, Renewable Energy, Aquaculture

### 🌿 Agro-Village Ecosystem
- **Virtual Farm Tours** — Immersive farm exploration and project documentation
- **Direct Producer Links** — Connect investors with on-ground farm operators
- **Sustainability Metrics** — Track carbon offset, water usage, and biodiversity scores

### 🧭 Investor Dashboard
- **Portfolio Overview** — Real-time investment performance and distribution charts
- **Transaction History** — Complete audit trail of investments and profit distributions
- **Document Center** — Prospectus, legal certifications, and risk disclosures
- **Profile & KYC Management** — Secure investor onboarding and verification

### 🌐 Public Portal
- **Project Marketplace** — Browse, filter, and deep-dive into investment opportunities
- **Impact Transparency** — Environmental and social impact reporting
- **Educational Blog** — Insights on Halal finance, agro-tech, and sustainable farming
- **Multi-Channel Support** — WhatsApp, email, and phone support integration

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     Sukher Khamar Frontend                   │
│                   React 19 + Vite + TypeScript               │
├─────────────────┬───────────────────┬───────────────────────┤
│   Public Portal │   Auth Layer      │  Investor Dashboard    │
│                 │                   │                        │
│  ▸ Home         │  ▸ Login          │  ▸ Portfolio           │
│  ▸ Projects     │  ▸ Register       │  ▸ Transactions        │
│  ▸ Agro-Village │                   │  ▸ Settings            │
│  ▸ Tourism      │                   │  ▸ Overview            │
│  ▸ Impact       │                   │                        │
│  ▸ Blog         │                   │                        │
│  ▸ Contact      │                   │                        │
├─────────────────┴───────────────────┴───────────────────────┤
│              Shared Component Library                        │
│   Navbar │ Footer │ Button │ InvestmentCalculator           │
├─────────────────────────────────────────────────────────────┤
│                   Service & Data Layer                       │
│         TanStack Query │ Axios │ Zustand │ Zod              │
├─────────────────────────────────────────────────────────────┤
│                    Laravel Backend API                       │
│            Filament CMS │ MySQL │ REST API                  │
└─────────────────────────────────────────────────────────────┘
```

---

## 🗂️ Project Structure

```
shukher-khamar/
├── 📁 public/
│   ├── favicon.png              # Custom brand favicon
│   └── icons.svg                # SVG icon sprite
│
├── 📁 src/
│   ├── 📁 components/
│   │   ├── 📁 investment/
│   │   │   └── InvestmentCalculator.tsx   # Memoized ROI calculator
│   │   ├── 📁 layout/
│   │   │   └── MainLayout.tsx             # Public page wrapper
│   │   ├── 📁 shared/
│   │   │   ├── Navbar.tsx                 # Responsive navigation
│   │   │   └── Footer.tsx                 # Site-wide footer
│   │   └── 📁 ui/
│   │       ├── Button.tsx                 # Polymorphic button component
│   │       └── button-variants.ts         # CVA variant definitions
│   │
│   ├── 📁 data/
│   │   └── mockData.ts          # Typed mock data (projects, stats, etc.)
│   │
│   ├── 📁 layouts/
│   │   └── DashboardLayout.tsx  # Authenticated investor dashboard shell
│   │
│   ├── 📁 lib/
│   │   └── utils.ts             # cn() utility & shared helpers
│   │
│   ├── 📁 pages/
│   │   ├── About.tsx            # Mission, values, team
│   │   ├── AgroVillage.tsx      # Agro-village ecosystem page
│   │   ├── Blog.tsx             # Article listing & featured post
│   │   ├── Contact.tsx          # Multi-channel contact form
│   │   ├── Home.tsx             # Hero, highlights, project showcase
│   │   ├── Impact.tsx           # Social & environmental metrics
│   │   ├── Login.tsx            # Authentication
│   │   ├── ProjectDetails.tsx   # Individual project + ROI calculator
│   │   ├── Projects.tsx         # Filterable project marketplace
│   │   ├── Register.tsx         # Investor onboarding
│   │   ├── Tourism.tsx          # Agro-resort & eco-tourism
│   │   └── 📁 dashboard/
│   │       ├── Overview.tsx     # Portfolio performance summary
│   │       ├── Portfolio.tsx    # Investment holdings
│   │       ├── Settings.tsx     # Profile & preferences
│   │       └── Transactions.tsx # Transaction history
│   │
│   ├── 📁 services/
│   │   └── api.ts               # Axios instance & API service layer
│   │
│   ├── App.tsx                  # Root router configuration
│   ├── index.css                # Global styles & Tailwind v4 theme
│   └── main.tsx                 # React entry point
│
├── index.html                   # HTML shell with SEO metadata
├── vite.config.ts               # Vite + Tailwind plugin config
├── tailwind.config.js           # Extended color palettes & tokens
├── tsconfig.app.json            # TypeScript compiler options
└── package.json                 # Dependencies & scripts
```

---

## 🛠️ Tech Stack

| Category | Technology | Version | Purpose |
|---|---|---|---|
| **Framework** | React | 19.x | Core UI library |
| **Language** | TypeScript | 6.0 | Type safety |
| **Build Tool** | Vite | 8.x | Fast dev server & bundler |
| **Styling** | Tailwind CSS | v4 | Utility-first CSS |
| **Animation** | Framer Motion | 12.x | Micro-animations & page transitions |
| **Routing** | React Router DOM | 7.x | Client-side routing |
| **Data Fetching** | TanStack Query | 5.x | Server state management & caching |
| **Forms** | React Hook Form | 7.x | Performant form handling |
| **Validation** | Zod | 4.x | Schema validation |
| **HTTP Client** | Axios | 1.x | API communication |
| **State** | Zustand | 5.x | Global client state |
| **Charts** | Recharts | 3.x | Data visualization |
| **UI Primitives** | Radix UI | 1.x | Accessible component foundations |
| **Icons** | Lucide React | 1.x | Consistent icon library |
| **Class Merging** | clsx + tailwind-merge | latest | Conditional className utilities |
| **Variants** | class-variance-authority | 0.7.x | Component variant system |

---

## 🚀 Getting Started

### Prerequisites

Ensure you have the following installed:

```bash
Node.js >= 18.0.0
npm >= 9.0.0
```

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/your-org/shukher-khamar.git
cd shukher-khamar
```

**2. Install dependencies**

```bash
npm install
```

**3. Set up environment variables**

```bash
cp .env.example .env.local
```

Edit `.env.local` with your configuration:

```env
VITE_API_BASE_URL=http://localhost:8000/api
VITE_APP_NAME=Sukher Khamar
VITE_APP_ENV=development
```

**4. Start the development server**

```bash
npm run dev
```

The app will be running at **[http://localhost:5173](http://localhost:5173)**

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start Vite development server with HMR |
| `npm run build` | TypeScript check + production build |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the codebase |

---

## ⚙️ Configuration

### Tailwind CSS v4

The project uses **Tailwind CSS v4** with the modern plugin-based architecture. Configuration is split between:

- **`src/index.css`** — `@import "tailwindcss"` entry + `@theme` block for design tokens
- **`tailwind.config.js`** — Extended `forest` color palette + custom animations
- **`vite.config.ts`** — `@tailwindcss/vite` plugin for compile-time integration

```ts
// vite.config.ts
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { alias: { '@': path.resolve(__dirname, './src') } }
})
```

### Path Aliases

The `@/` alias is configured for clean imports:

```ts
import { Button } from '@/components/ui/Button';
import { projects } from '@/data/mockData';
```

---

## 📱 Pages & Routes

### Public Routes (via `MainLayout`)

| Route | Page | Description |
|---|---|---|
| `/` | Home | Hero section, project highlights, testimonials |
| `/about` | About | Mission, values, leadership team |
| `/projects` | Projects | Filterable investment marketplace |
| `/projects/:id` | ProjectDetails | Individual project with ROI calculator |
| `/agro-village` | AgroVillage | Eco-farming village experience |
| `/tourism` | Tourism | Agro-resort & eco-retreat programs |
| `/impact` | Impact | ESG metrics & sustainability reports |
| `/blog` | Blog | Articles on Halal finance & agri-tech |
| `/contact` | Contact | Multi-channel support & inquiry form |

### Authentication Routes

| Route | Page | Description |
|---|---|---|
| `/login` | Login | Investor sign-in |
| `/register` | Register | New investor onboarding |

### Dashboard Routes (Protected)

| Route | Page | Description |
|---|---|---|
| `/dashboard` | Overview | Portfolio summary & key metrics |
| `/dashboard/portfolio` | Portfolio | Investment holdings & performance |
| `/dashboard/transactions` | Transactions | Payment & profit history |
| `/dashboard/settings` | Settings | Profile, KYC & preferences |

---

## 🎨 Design System

### Brand Colors

The platform uses a curated **Forest & Earth** palette representing nature, growth, and trust:

```css
/* Forest Green Scale */
--forest-50:  #f1f7f4   /* Lightest tint — backgrounds */
--forest-100: #dcece2   /* Borders, dividers */
--forest-400: #5f9d7c   /* Interactive accents */
--forest-500: #45855c   /* Primary brand green */
--forest-600: #336a49   /* Hover states */
--forest-700: #295439   /* Gradient start */
--forest-900: #1d3928   /* Dark text */
--forest-950: #101e16   /* Darkest — hero overlays */

/* Accent */
--accent: hsl(45 40% 60%)  /* Warm organic gold */
```

### Typography

- **Primary Font**: System font stack (configured via Tailwind)
- **Weights**: 400, 500, 600, 700, 800, 900
- **Scale**: Responsive fluid typography from `text-xs` to `text-7xl`

### Component Variants

The `Button` component supports 7 semantic variants:

```tsx
<Button variant="default" />     // Primary CTA
<Button variant="premium" />     // Gradient forest green — hero CTAs
<Button variant="forest" />      // Solid forest — secondary actions
<Button variant="outline" />     // Bordered — tertiary actions
<Button variant="ghost" />       // No background — nav links
<Button variant="secondary" />   // Muted tone
<Button variant="destructive" /> // Danger/delete actions
```

### Glassmorphism

A `.glass-morphism` utility class provides the signature frosted-glass effect used across the dashboard and modals:

```css
.glass-morphism {
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.3);
}
```

---

## 📊 Dashboard

The investor dashboard (`/dashboard`) is a fully protected, authenticated workspace featuring:

- **Real-time Portfolio Metrics** — Total invested, current value, profit earned
- **Recharts Data Visualization** — Area charts, pie charts, and progress indicators
- **Multi-project Tracking** — Individual project performance cards
- **Responsive Sidebar Navigation** — Collapsible on mobile with smooth animations
- **Notification Center** — Investment alerts and profit distribution updates

---

## 🔗 API Integration

The frontend is architected for seamless integration with a **Laravel 11 + Filament CMS** backend.

### Service Layer (`src/services/api.ts`)

```ts
import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});
```

### TanStack Query Pattern

```tsx
const { data: projects, isLoading } = useQuery({
  queryKey: ['projects'],
  queryFn: () => api.get('/projects').then(res => res.data),
});
```

### Expected API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/projects` | List all investment projects |
| `GET` | `/api/projects/:id` | Single project details |
| `POST` | `/api/auth/login` | Investor authentication |
| `POST` | `/api/auth/register` | New investor registration |
| `GET` | `/api/dashboard/portfolio` | Investor portfolio data |
| `GET` | `/api/dashboard/transactions` | Transaction history |
| `POST` | `/api/investments` | Create new investment |

---

## 🌐 Deployment

### Production Build

```bash
npm run build
```

Output is generated in the `dist/` directory.

### Recommended Hosting

| Platform | Use Case |
|---|---|
| **Vercel** | Zero-config deployment, auto CI/CD from Git |
| **Netlify** | Static hosting with form handling |
| **AWS S3 + CloudFront** | Enterprise-grade CDN delivery |
| **DigitalOcean Apps** | Full-stack with backend proximity |

### Environment Variables for Production

```env
VITE_API_BASE_URL=https://api.sukherkhamar.com/api
VITE_APP_ENV=production
```

> **Note**: All `VITE_` prefixed variables are inlined at build time. Never expose secret keys here.

---

## 🗺️ Roadmap

### Phase 1 — Foundation ✅
- [x] Public portal with all static pages
- [x] Investor authentication UI
- [x] Interactive ROI calculator
- [x] Dashboard shell with navigation
- [x] Tailwind CSS v4 migration
- [x] Custom branding & favicon

### Phase 2 — Backend Integration 🔄
- [ ] Connect TanStack Query to Laravel API
- [ ] Real-time project data from Filament CMS
- [ ] Investor authentication with JWT tokens
- [ ] Form validation with React Hook Form + Zod

### Phase 3 — Advanced Features 📋
- [ ] Payment gateway integration (bKash, Nagad, Bank Transfer)
- [ ] KYC document upload workflow
- [ ] Push notifications for profit distributions
- [ ] Mobile-responsive PWA with offline support
- [ ] Multi-language support (English / বাংলা)

### Phase 4 — Scale & Optimize 🚀
- [ ] SEO with dynamic Open Graph meta tags
- [ ] Schema.org structured data for investment listings
- [ ] Performance audit & Core Web Vitals optimization
- [ ] End-to-end testing with Playwright

---

## 🤝 Contributing

We welcome contributions from the community! Please follow these steps:

1. **Fork** the repository
2. **Create** your feature branch: `git checkout -b feature/your-feature`
3. **Commit** your changes: `git commit -m 'feat: add your feature'`
4. **Push** to the branch: `git push origin feature/your-feature`
5. **Open** a Pull Request

### Code Standards

- TypeScript strict mode — no `any` types
- No unused imports or variables (enforced by ESLint)
- Components export only components (Fast Refresh compliance)
- Use the `@/` path alias for all internal imports
- All icons from `lucide-react` — verify export names before use

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

<div align="center">

### 🌿 Built with Purpose. Grown with Integrity.

*Sukher Khamar — Where ethical finance meets the soil of Bangladesh.*

<br />

**[🌐 Website](https://sukherkhamar.com)** • **[📧 Contact](mailto:hello@sukherkhamar.com)** • **[📱 WhatsApp](https://wa.me/8801234567890)**

<br />

<sub>Made with ❤️ for a greener, more equitable Bangladesh</sub>

</div>
