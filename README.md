# LockIn

**A realtime voting + leaderboard web app for awards-night watch parties.**

<p align="center">
  <img src="docs/rec-academy.avif" alt="Event branding" width="420" />
</p>

<p align="center">
  <strong>Players</strong> vote live · <strong>Host</strong> locks questions · correct answers revealed on-demand · <strong>Leaderboard</strong> updates instantly
</p>

---

## What it does

- **Live multiple-choice voting**: players join with a name and vote in real time.
- **Host controls**: lock a question, then pick the correct answer when ready.
- **Scoring + leaderboard**: points appear as correct answers are revealed.
- **Guest Awards mode**: a second, host-enabled round where players vote on fun categories.

## Routes

- **Player voting**: `/`
- **Leaderboard**: `/stats`
- **Guest Awards**: `/guest-awards`
- **Admin / host view**: `/admin?key=YOUR_ADMIN_SECRET`

## Quickstart

### Requirements

- **Node.js**: >= 18

### Install

```bash
npm install
```

### Configure

Create a `.env` file (or edit the existing one) with:

```bash
PORT=3000
SESSION_SECRET=change-me
ADMIN_SECRET=change-me

# Optional: persist state somewhere else
# STATE_FILE=./data/state.json

# Optional: load prior state on startup
# LOAD_STATE=1
```

### Run

```bash
npm start
```

Then open:

- `http://localhost:3000` (players)
- `http://localhost:3000/admin?key=change-me` (host)
- `http://localhost:3000/stats` (leaderboard)

### Dev mode

```bash
npm run dev
```

## Branding + imagery

This repo’s UI styling is already “awards night” themed (gold + black, serif display font).

- **Footer image**: `public/rec-academy.avif` (copied to `docs/rec-academy.avif` for GitHub rendering)
- **Font**: `public/fonts/GalaxiePolaris-Book.otf` and `public/fonts/GalaxiePolaris-Bold.otf`

### Screenshot placeholders (add yours)

Drop screenshots into `docs/` and uncomment these:

<!--
![Voting screen](docs/screenshot-voting.png)
![Host controls](docs/screenshot-admin.png)
![Leaderboard](docs/screenshot-leaderboard.png)
![Guest Awards](docs/screenshot-guest-awards.png)
-->

## How scoring works

- Host sets the correct answer after locking a question.
- Players with the correct vote receive points.
- Current defaults: **2 points** for `q1`–`q4`, **1 point** for others.

## State + persistence

- State is stored in `data/state.json` by default (see `STATE_FILE`).
- To restore prior state on startup, set `LOAD_STATE=1` or run with `--load-state`.

## Tech stack

- **Server**: Express + `express-session`
- **Realtime**: Socket.IO
- **Client**: vanilla JS + CSS (served from `public/`)

---

## Name

Confirmed name: **LockIn**

