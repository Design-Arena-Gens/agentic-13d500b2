# Agentic Splitwise UI

A mobile-first Splitwise-inspired experience built with Next.js 14 and React. The interface prioritises quick balance checks, fast expense capture, and clear collaboration tools for friends and groups.

## ✨ Highlights

- **Dashboard overview** with colour-coded net balance, quick access to recent activity, and a floating action button for new expenses.
- **Friends hub** featuring search, per-friend balances, and detailed shared expense timelines with settle-up prompts.
- **Group management** with inline creation workflow, expense summaries, and dedicated detail pages for every group.
- **Activity feed** that surfaces the latest expenses and settlements in a friendly, chronological timeline.
- **Expense composer** supporting amount/date/category, multi-participant selection (friends or groups), split strategies, currency choice, and optional receipt upload.
- Polished design system using the #3178C6 / #76BEEB palette, rounded surfaces, soft shadows, and Roboto typography.

## 🚀 Getting Started

```bash
npm install
npm run dev
```

The app runs at `http://localhost:3000`. Trigger a production build with `npm run build`, or lint the project with `npm run lint`.

## 🛠️ Tech Stack

- Next.js 14 (App Router, TypeScript, typed routes)
- React 18 client + server components
- CSS modules & global design tokens
- ESLint with Next.js core-web-vitals rules

## 📁 Structure

```
src/
  app/
    (app)/
      activity/
      dashboard/
      expense/new/
      friends/
      groups/
    layout.tsx
    globals.css
  components/
    common/
    groups/
    navigation/
  data/
```

## ✅ Accessibility & UX

- High-contrast palette, focus states, and screen-reader labelling for navigation and forms.
- Mobile-first layout with safe-area aware bottom navigation and floating action button.
- Inline validation for expense creation and search workflows.

## 📦 Deployment

The project targets Vercel. After running `npm run build`, deploy with:

```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-13d500b2
```

Once live, verify via `curl https://agentic-13d500b2.vercel.app`.
