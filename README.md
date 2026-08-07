# Dopa Tune

Dopa Tune is an MVP productivity web app that helps users tune their current state before a focus session. It uses a simple rule-based analysis of mood color, state text, and work goal to estimate stress, dopamine overload, and focus readiness, then recommends a focus sound.

## Core Features

- Check in with an emotion color, current state text, goal, and planned focus time.
- Analyze stress score, dopamine overload score, and focus readiness.
- Recommend a focus sound based on the analysis result.
- Run a focus session with a countdown timer, pause/resume controls, interruption tracking, and a Web Audio based sound player.
- Save session feedback and review recent focus reports.
- View report KPIs and charts for focus minutes and sound performance.

## Tech Stack

- Next.js App Router
- TypeScript
- React
- Tailwind CSS
- Recharts
- Web Audio API
- localStorage

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open the app:

```text
http://localhost:3000
```

Build for production:

```bash
npm run build
```

Run lint checks:

```bash
npm run lint
```

## MVP Scope

This MVP is intentionally local-first and rule-based.

- No backend server or database.
- No authentication.
- No AI API integration yet.
- No persisted cloud user profile.
- Sound generation uses Web Audio noise synthesis for MVP playback.
- Session, analysis, and report data are stored in browser localStorage.

## User Flow

```text
/check-in -> /analysis -> /session -> /feedback -> /report
```

1. The user enters current state details on `/check-in`.
2. `/analysis` creates and stores a rule-based analysis result.
3. `/session` starts a timer and lets the user play the recommended sound.
4. `/feedback` saves final session feedback.
5. `/report` summarizes saved sessions.

## Future Improvements

- Add real AI-based state analysis and sound recommendation.
- Add user accounts and cloud sync.
- Add richer audio presets and audio file playback.
- Add session history filters and trend comparisons.
- Add accessibility pass for keyboard-first workflows and screen readers.
- Add automated browser tests for the full MVP flow.
- Add exportable reports.
