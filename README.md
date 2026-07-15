# 🏟️ StadiumAI 2026

> **Making Every Match Smarter.**

[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)](https://typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8?style=flat-square&logo=tailwindcss)](https://tailwindcss.com)
[![Gemini AI](https://img.shields.io/badge/Google%20Gemini-2.0-4285F4?style=flat-square&logo=google)](https://deepmind.google/technologies/gemini/)
[![Firebase](https://img.shields.io/badge/Firebase-latest-FFCA28?style=flat-square&logo=firebase)](https://firebase.google.com)
[![Netlify](https://img.shields.io/badge/Deploy-Netlify-00C7B7?style=flat-square&logo=netlify)](https://netlify.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg?style=flat-square)](LICENSE)
[![WCAG AA](https://img.shields.io/badge/Accessibility-WCAG%20AA-brightgreen?style=flat-square)](https://www.w3.org/WAI/WCAG21/quickref/)

The official **Generative AI-powered Smart Stadium & Tournament Operations Platform** for FIFA World Cup 2026, built for the **Hack2Skill PromptWars Virtual 2026** competition.

---

## 🎯 Problem Statement

FIFA World Cup 2026 will host **3.4 million fans** across 16 cities and 3 countries — the largest edition in history. Managing crowd safety, fan experience, sustainability, and operations at this scale creates unprecedented challenges:

- **82,500-seat stadiums** require intelligent real-time crowd management
- **Fans from 200+ nations** need multilingual assistance in unfamiliar cities
- **250+ volunteers** per venue need coordinated AI-driven task management
- **Emergency response** requires sub-3-minute situational awareness
- **Sustainability targets** need automated monitoring and optimization

---

## ✅ Solution

**StadiumAI 2026** is a unified AI operations platform powered by **Google Gemini 2.0** that serves every role involved in match-day operations:

| Role | Key Features |
|------|-------------|
| 🎟️ **Fans** | Digital ticket, seat navigation, food recommendations, transport, AI chat |
| 🏗️ **Organizers** | Live crowd analytics, AI recommendations, gate queue management |
| 🛡️ **Security** | Heatmaps, risk assessment, incident timeline, emergency broadcast |
| 🙋 **Volunteers** | Task management, check-in, QR verification, incident reporting |
| 🌱 **Sustainability** | Real-time energy/water/waste tracking, AI eco tips |
| ♿ **Accessibility** | Voice navigation, wheelchair routes, screen reader support |

---

## 🏗️ Architecture

```mermaid
graph TB
    subgraph Frontend["Frontend (Next.js 15 / React 19)"]
        LP[Landing Page]
        FD[Fan Dashboard]
        OD[Organizer Dashboard]
        SD[Security Dashboard]
        VD[Volunteer Dashboard]
        SUS[Sustainability]
        ACC[Accessibility Hub]
        LF[Lost & Found]
    end

    subgraph AI["AI Layer (Google Gemini 2.0)"]
        CHAT[Stadium AI Chat]
        FUNC[Function Calling]
        PRED[Crowd Prediction]
        REC[Recommendations]
    end

    subgraph API["API Routes (Next.js Server)"]
        CHAT_API[/api/ai/chat]
        PRED_API[/api/ai/predict]
        REC_API[/api/ai/recommend]
    end

    subgraph Firebase["Firebase"]
        AUTH[Authentication]
        FS[Firestore DB]
        STORE[Storage]
    end

    FD --> CHAT
    OD --> PRED
    OD --> REC
    SD --> REC
    CHAT --> CHAT_API
    PRED --> PRED_API
    REC --> REC_API
    CHAT_API --> FUNC
    PRED_API --> FUNC
    REC_API --> FUNC
    Frontend --> AUTH
    Frontend --> FS
    AUTH --> Firebase
```

---

## ⚡ Tech Stack

### Frontend
| Technology | Version | Purpose |
|------------|---------|---------|
| Next.js | 15 (App Router) | Full-stack React framework |
| React | 19 | UI library |
| TypeScript | 5 | Type safety |
| Tailwind CSS | 4 | Utility-first styling |
| Framer Motion | 12 | Animations & transitions |
| Recharts | 3 | Analytics charts |
| Lucide React | latest | Icon library |

### Backend & AI
| Technology | Purpose |
|------------|---------|
| Next.js API Routes | Secure server-side AI calls |
| Google Gemini 2.0 Flash | AI assistant + function calling |
| Firebase Firestore | Real-time database |
| Firebase Auth | Secure authentication |

### Dev & Deploy
| Technology | Purpose |
|------------|---------|
| Vitest | Unit testing |
| Playwright | E2E testing |
| Netlify | Production deployment |
| ESLint | Code quality |

---

## 🤖 AI Features

### Gemini Function Calling

The AI assistant uses **structured function calling** instead of plain chatbot responses:

```typescript
// Functions available to Gemini
- get_zone_crowd_status(zone)       // Real-time crowd data
- find_nearest_facility(type, section, accessibility)  // Facility finder
- get_transport_options(direction, origin)  // Transport guidance
- get_food_recommendations(dietary, section, max_wait)  // Food AI
- report_emergency(type, location, description)  // SOS system
- get_seat_directions(section, row, seat, current_location)  // Navigation
```

### Context-Aware Prompting

```typescript
const systemPrompt = `
You are StadiumAI — the official intelligent assistant for FIFA World Cup 2026.
User Role: ${role}        // fan | organizer | security | volunteer
Language: ${language}     // 10+ supported languages
Stadium Status: ${context} // Live crowd, queue, weather data
`;
```

---

## 🖥️ Dashboards

### 🎟️ Fan Dashboard (`/fan`)
- Live match score with real-time updates
- Digital QR ticket with seat info
- Gate queue wait times with color-coded status
- Navigation guide with step-by-step directions
- Food vendors with dietary filters
- Transport options with accessibility indicators
- Floating AI assistant

### 📊 Organizer Dashboard (`/organizer`)
- 6 live KPI cards (attendance, alerts, queue, parking, transit, sustainability)
- Stadium occupancy area chart (hourly)
- Gate queue bar chart with color coding
- Zone-by-zone crowd density with progress bars
- AI recommendations with impact estimates
- Active alerts with severity badges
- Gate queue detail table

### 🛡️ Security Dashboard (`/security`)
- Critical alert banners with ARIA live regions
- AI risk assessment by zone (0-100 score)
- Emergency broadcast system with presets
- Incident timeline with status tracking

### 🙋 Volunteer Hub (`/volunteer`)
- Volunteer profile with shift info
- Animated task progress bar
- Task cards with AI-suggested label
- QR verification panel
- Incident reporting form

### 🌱 Sustainability Monitor (`/sustainability`)
- 6 resource KPI cards (water, electricity, waste, carbon, transit, solar)
- Multi-layer area chart (hourly resource usage)
- Radial bar chart (goal achievement)
- AI-generated sustainability recommendations

### ♿ Accessibility Hub (`/accessibility`)
- WCAG AA compliance badge
- 6 accessibility feature cards
- Accessible facilities grid
- Keyboard navigation guide
- Emergency support contact

### 📦 Lost & Found (`/lost-found`)
- Searchable, filterable item list
- Status badges (lost/found/matched/claimed)
- Children emergency highlighting
- Report lost item modal with form validation

---

## 🚀 Quick Start

### Prerequisites
- Node.js 20+
- npm 10+
- Git

### Installation

```bash
# Clone the repository
git clone https://github.com/divyanshagoyan-alt/StadiumAI-2026.git
cd StadiumAI-2026

# Install dependencies
npm install --legacy-peer-deps

# Copy environment variables
cp .env.example .env.local

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

> **Demo Mode**: Set `NEXT_PUBLIC_DEMO_MODE=true` in `.env.local` to run fully without any API keys. All AI responses and data will use realistic mock data.

---

## ⚙️ Configuration

### Environment Variables

Create `.env.local` with:

```env
# Required for live AI (optional in demo mode)
GEMINI_API_KEY=your_gemini_api_key

# Required for live maps (optional in demo mode)  
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_maps_key

# Firebase (optional in demo mode)
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
# See .env.example for all variables

# Enable demo mode (no API keys required)
NEXT_PUBLIC_DEMO_MODE=true
```

---

## 🚢 Deployment

### Netlify (Recommended)

1. **Connect your repository** to Netlify
2. **Build settings**:
   - Build command: `npm run build`
   - Publish directory: `.next`
3. **Environment variables**: Set in Netlify dashboard
4. **Plugin**: `@netlify/plugin-nextjs` is configured in `netlify.toml`

The `netlify.toml` is already configured with:
- Next.js plugin
- Security headers
- Static asset caching
- Demo mode enabled by default

---

## 🧪 Testing

```bash
# Run unit tests (Vitest)
npm run test

# Run with coverage
npm run test:coverage

# Run E2E tests (Playwright)
npm run test:e2e

# Type check
npm run type-check

# Lint
npm run lint
```

### Test Coverage
- **Unit tests**: `tests/unit/formatters.test.ts` — 18 test cases
- **E2E tests**: `tests/e2e/app.spec.ts` — 16 test scenarios across 6 pages

---

## 🔒 Security

| Feature | Implementation |
|---------|---------------|
| **No hardcoded secrets** | All keys via environment variables |
| **Server-side AI** | Gemini API key never exposed to client |
| **Rate limiting** | 50 requests/minute per IP (in-memory) |
| **Input sanitization** | HTML tag stripping on all user input |
| **Security headers** | CSP, X-Frame-Options, HSTS via Next.js |
| **Protected routes** | Auth context with role-based access |
| **HTTPS** | Enforced via Netlify + HSTS header |

---

## ♿ Accessibility (WCAG AA)

| Feature | Implementation |
|---------|---------------|
| Skip navigation | Keyboard-accessible skip link |
| Semantic HTML | Proper heading hierarchy, landmarks |
| ARIA labels | All interactive elements labelled |
| Focus indicators | Visible focus ring on all focusables |
| Screen readers | ARIA live regions for dynamic content |
| Keyboard navigation | Full keyboard operability |
| Color contrast | WCAG AA 4.5:1 minimum ratio |
| High contrast | `forced-colors` media query support |
| Reduced motion | Respects `prefers-reduced-motion` |

---

## ⚡ Performance

| Optimization | Detail |
|-------------|--------|
| Code splitting | Automatic per-route with App Router |
| Image optimization | Next.js Image with AVIF/WebP |
| Package imports | Optimized lucide-react, recharts, framer-motion |
| Memoization | `useCallback`, `useMemo` in hooks |
| Lazy loading | Components loaded on demand |
| Console removal | Production build strips console.* |
| Font loading | Inter via `next/font/google` with `display: swap` |

---

## 📁 Folder Structure

```
stadiumai-2026/
├── app/                        # Next.js App Router
│   ├── api/ai/                 # Secure AI API routes
│   │   ├── chat/route.ts       # Gemini chat endpoint
│   │   ├── predict/route.ts    # Crowd prediction
│   │   └── recommend/route.ts  # Recommendations
│   ├── fan/page.tsx            # Fan Dashboard
│   ├── organizer/page.tsx      # Organizer Dashboard
│   ├── security/page.tsx       # Security Dashboard
│   ├── volunteer/page.tsx      # Volunteer Hub
│   ├── sustainability/page.tsx # Sustainability Monitor
│   ├── accessibility/page.tsx  # Accessibility Hub
│   ├── lost-found/page.tsx     # Lost & Found
│   ├── layout.tsx              # Root layout + SEO
│   ├── page.tsx                # Landing page
│   └── globals.css             # Global styles + design tokens
├── components/
│   ├── ai/AIAssistant.tsx      # Floating AI chat widget
│   └── ui/toaster.tsx          # Toast notifications
├── constants/index.ts          # All sample data & constants
├── contexts/AuthContext.tsx    # Auth state management
├── firebase/config.ts          # Firebase initialization
├── hooks/useAI.ts              # AI chat state hook
├── lib/gemini.ts               # Gemini AI client
├── tests/
│   ├── unit/formatters.test.ts # Vitest unit tests
│   └── e2e/app.spec.ts         # Playwright E2E tests
├── types/index.ts              # TypeScript type definitions
├── utils/formatters.ts         # Utility functions
├── netlify.toml                # Netlify deployment config
├── next.config.ts              # Next.js configuration
├── tailwind.config.ts          # Tailwind CSS config
├── vitest.config.ts            # Vitest test config
└── .env.example                # Environment template
```

---

## 🌟 Features Checklist

### AI Features
- [x] Gemini 2.0 Flash integration
- [x] Function calling (6 stadium functions)
- [x] Structured context-aware prompts
- [x] 10+ language support
- [x] Crowd prediction
- [x] AI recommendations
- [x] Sustainability AI tips
- [x] Demo mode (no API key required)

### Dashboards
- [x] Fan Dashboard (8 panels)
- [x] Organizer Dashboard (charts + analytics)
- [x] Security Dashboard (alerts + broadcast)
- [x] Volunteer Hub (tasks + QR + reporting)
- [x] Sustainability Monitor (6 KPIs + charts)
- [x] Accessibility Hub (6 features + facilities)
- [x] Lost & Found (search + report modal)

### UI/UX
- [x] Apple-inspired glassmorphism design
- [x] Dark mode (default)
- [x] Framer Motion animations
- [x] Responsive (mobile + desktop)
- [x] Loading skeletons
- [x] Toast notifications
- [x] Premium typography (Inter)

### Technical
- [x] TypeScript strict mode
- [x] WCAG AA accessibility
- [x] Rate limiting
- [x] Input sanitization
- [x] Security headers
- [x] Netlify deployment
- [x] Vitest unit tests
- [x] Playwright E2E tests

---

## 🔮 Future Scope

- [ ] Real-time Firebase Firestore live updates
- [ ] Google Maps API stadium floor plan integration
- [ ] Push notifications (Web Push API)
- [ ] QR code scanner (camera API)
- [ ] Offline mode (Service Worker + IndexedDB)
- [ ] Voice commands (Web Speech API)
- [ ] Digital Twin 3D stadium visualization (Three.js)
- [ ] Predictive ML crowd analytics (Vertex AI)
- [ ] Weather API integration (Google Weather)
- [ ] Hotel & transport booking integration
- [ ] Multi-stadium operator view

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgements

- [Google Gemini](https://deepmind.google/technologies/gemini/) — Generative AI backbone
- [FIFA World Cup 2026](https://www.fifa.com/fifaplus/en/tournaments/mens/worldcup/canadamexicousa2026) — The inspiration
- [Hack2Skill PromptWars 2026](https://hack2skill.com) — The competition platform
- [Next.js](https://nextjs.org) · [Tailwind CSS](https://tailwindcss.com) · [Framer Motion](https://framer.com/motion) · [Recharts](https://recharts.org)

---

<div align="center">

**Built with ❤️ for FIFA World Cup 2026 · Powered by Google Gemini**

[🏟️ Live Demo](https://stadiumai-2026.netlify.app) · [🐛 Report Bug](https://github.com/divyanshagoyan-alt/StadiumAI-2026/issues) · [✨ Request Feature](https://github.com/divyanshagoyan-alt/StadiumAI-2026/issues)

</div>
