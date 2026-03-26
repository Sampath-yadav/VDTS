# VDTS — Incident Management System · Case Study

A production-grade, responsive case study webpage built with **Next.js 14** (App Router) and **Tailwind CSS**.

## ✨ Features

- **12 modular sections** — Hero, Overview, Problem, Solution, Users, Features, Workflow, Lifecycle, Design Approach, Outcome, Takeaways, Closing CTA
- **Scroll-triggered animations** — Intersection Observer powered reveal animations
- **Animated counters** — Metrics that count up when scrolled into view
- **Interactive lifecycle viewer** — Clickable ticket status flow
- **Micro-interactions** — Hover states with scale, glow, gradient accents, and elevation changes
- **Responsive design** — Optimized layouts for desktop, tablet, and mobile
- **Performance-first** — CSS-only animations, no heavy animation libraries
- **White background theme** — Clean, professional aesthetic
- **Navbar/Footer slots** — Pre-allocated space for your existing nav/footer components

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
vdts-case-study/
├── public/
│   └── logo.png                    # VDTS logo
├── src/
│   ├── app/
│   │   ├── globals.css             # Tailwind + custom animations
│   │   ├── layout.js               # Root layout with nav/footer slots
│   │   └── page.js                 # Main page (assembles all sections)
│   └── components/
│       ├── ui/
│       │   ├── useInView.js        # Scroll detection hook
│       │   ├── Reveal.jsx          # Scroll-reveal animation wrapper
│       │   ├── SectionLabel.jsx    # Section badge/pill component
│       │   └── AnimatedCounter.jsx # Count-up number animation
│       ├── HeroSection.jsx
│       ├── OverviewSection.jsx
│       ├── ProblemSection.jsx
│       ├── SolutionSection.jsx
│       ├── UsersSection.jsx
│       ├── FeaturesSection.jsx
│       ├── WorkflowSection.jsx
│       ├── LifecycleSection.jsx
│       ├── DesignApproachSection.jsx
│       ├── OutcomeSection.jsx
│       ├── TakeawaysSection.jsx
│       └── ClosingSection.jsx
├── tailwind.config.js
├── postcss.config.js
├── next.config.js
├── jsconfig.json
└── package.json
```

## 🎨 Design System

- **Fonts**: DM Sans (body) + Sora (display/headings) + JetBrains Mono (code/numbers)
- **Colors**: Blue-brand primary (`#1a5cf5`) + Cyan accent (`#06b6d4`) on white
- **Animations**: CSS-powered with `cubic-bezier(0.16, 1, 0.3, 1)` easing
- **Spacing**: 8px grid system with generous whitespace

## 📝 Customization

- **Add your mockup**: Replace the skeleton placeholder in `HeroSection.jsx` with your actual dashboard mockup image
- **Add navbar/footer**: The layout has `#navbar-slot` and `#footer-slot` divs reserved — replace with your components
- **Update links**: CTA buttons in `ClosingSection.jsx` point to `#` — update with your real URLs

## 📄 License

This project is for portfolio/presentation purposes.
