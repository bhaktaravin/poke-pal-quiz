# PokéQuiz

A retro CRT-styled Pokémon quiz game. Guess the Pokémon from its silhouette, build streaks, and compete on the leaderboard.

## Stack

- React + TypeScript + Vite
- Tailwind CSS + shadcn/ui
- Firebase Firestore (leaderboard)
- PokéAPI

## Setup

1. Clone the repo
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a Firebase project at [console.firebase.google.com](https://console.firebase.google.com), add a Web app, and copy your config into `src/components/config/firebase.tsx`
4. Enable Firestore in your Firebase project
5. Run locally:
   ```bash
   npm run dev
   ```

## Deploy

Works out of the box with Vercel or Netlify — just connect your repo and deploy.
