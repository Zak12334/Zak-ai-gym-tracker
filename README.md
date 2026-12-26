# IronMind - AI Gym Tracker

A comprehensive gym and nutrition tracking app with AI-powered insights, multi-user authentication, and personalized goals.

## Features

### Workout Tracking
- Log exercises with sets, reps, and weights
- Customizable workout splits (PPL, Bro Split, Upper/Lower, Full Body, or Custom)
- Smart Targets: AI-powered weight/rep recommendations based on your history
- Session timer with persistence (survives browser refresh)
- Edit and delete past workout sessions
- Default exercise suggestions for each workout type

### Nutrition Tracking
- **Real Food Database Search** - Search foods from USDA FoodData Central + Open Food Facts (same databases MyFitnessPal uses)
- Accurate nutrition data for any food - no more estimates
- Barcode scanning for quick food entry (Open Food Facts)
- AI photo estimation - snap a pic of your meal
- Manual entry for custom foods
- Water intake tracking
- Personalized calorie and protein goals calculated from your stats (Mifflin-St Jeor formula)

### AI Analysis
- Monthly strength reports analyzing your progression
- Plateau detection with deload recommendations
- Trend analysis (progressing, maintaining, regressing)

### Multi-User Support
- Email/password authentication
- Google sign-in
- Per-user data isolation with Firestore security rules
- Session persistence across browser restarts

## Run Locally

**Prerequisites:** Node.js 18+

1. Install dependencies:
```bash
npm install
```

2. Copy `.env.example` to `.env.local` and fill in the values (see Firebase Setup below).

3. Run the development server:
```bash
npm run dev
```

## Deploy to Vercel

1. Push to GitHub
2. Import project to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

## Firebase Setup

1. At https://console.firebase.google.com create a project. Stay on the free Spark plan.
2. **Authentication** > Get started > enable **Google** (and **Email/Password** if you want it).
3. **Firestore Database** > Create database > production mode. Pick a location near you (it cannot be changed later).
4. **Firestore Database** > Rules: paste the contents of `firestore.rules` and publish.
5. **Project settings** > Your apps > add a **Web app**, and copy its config into the `VITE_FIREBASE_*` variables.
6. **Authentication** > Settings > Authorized domains: add your Vercel domain (and `localhost` for local use).
7. Sign in to the app once, then copy your **User UID** from Authentication > Users into `ALLOWED_UID` in Vercel and redeploy.

The AI routes in `api/` only run on Vercel (or `vercel dev`), not under `npm run dev`.

## Tech Stack

- **Frontend:** React + TypeScript + Tailwind CSS
- **Backend:** Firebase (Auth, Firestore)
- **AI:** Claude API (Anthropic)
- **Build:** Vite
- **Deploy:** Vercel

## License

MIT
