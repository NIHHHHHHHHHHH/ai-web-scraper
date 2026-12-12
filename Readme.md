# AI Web Scraper

Paste a webpage URL and get a short AI summary.

**Live demo:** https://ai-web-scraper-black.vercel.app

## Tech Stack
React, Vite, Tailwind CSS, Node.js, Express, Cheerio, Google Gemini API

## Run Locally
You need Node.js 22.12 or newer and a free Gemini API key from Google AI Studio.

### Backend
```bash
cd server
npm install
```
Create `server/.env`:
```
GEMINI_API_KEY=your_key_here
PORT=5000
```
```bash
npm run dev
```

### Frontend (second terminal)
```bash
cd client
npm install
```
Create `client/.env`:
```
VITE_API_URL=http://localhost:5000
```
```bash
npm run dev
```
Open http://localhost:5173

## Limitations
- JavaScript-heavy or bot-protected sites may not work.
- Only the first 15,000 characters are summarized.