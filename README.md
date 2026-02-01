# Voting App

Local voting app for award-style multiple-choice questions. Participants vote from their phones; an admin locks questions and reveals the correct answer live. One vote per device (session).

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy env and set secrets:

   ```bash
   cp .env.example .env
   ```

   Edit `.env`: set `SESSION_SECRET` and `ADMIN_SECRET` (and optionally `PORT`).

3. (Optional) To show the Recording Academy footer image, copy `rec-academy.avif` into `public/`.

## Run

```bash
npm start
```

Or with auto-restart on file changes:

```bash
npm run dev
```

The app listens on `0.0.0.0`, so it is reachable from other devices on your network.

## Connect from phones on LAN

1. Find this machine’s local IP (e.g. `192.168.1.5`):
   - macOS/Linux: `ifconfig` or `ip addr`
   - Windows: `ipconfig`

2. On your phone’s browser, open:
   - **Participant:** `http://<this-machine-ip>:3000` (or your `PORT`)
   - **Admin:** `http://<this-machine-ip>:3000/admin?key=YOUR_ADMIN_SECRET`

Participants vote on each question (one vote per device). Admin can lock a question, then set the correct answer to reveal the winner; everyone sees live stats.
