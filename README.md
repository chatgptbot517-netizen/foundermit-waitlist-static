# FounderMitr.in Waitlist Page 🚀

A stunning, production-ready waitlist page for **FounderMitr.in** — India's first AI-powered co-founder matching platform.

## Features
- **Modern Design**: Premium white-base aesthetic with purple (#6C47FF) and blue (#00B4FF) accents.
- **Interactive Form**: Multi-step feel with role selection cards and live character counting.
- **Live Stats**: Real-time counters for Founders, Cities, and Ideas.
- **Referral System**: Unique referral link generation with position tracking and social sharing.
- **Animations**: Mesh gradient hero, GSAP scroll reveals, and canvas-confetti on success.
- **Responsive**: Fully optimized for mobile, tablet, and desktop.
- **Backend**: Simple Node.js/Express server with JSON-based persistence (no heavy DB setup required).

## Setup Instructions

### 1. Prerequisites
Ensure you have [Node.js](https://nodejs.org/) installed on your system.

### 2. Installation
Navigate to the project directory and install dependencies:
```bash
npm install
```

### 3. Running the Server
Start the production-ready server:
```bash
node server.js
```
The page will be live at `http://localhost:4000`.

## Project Structure
- `server.js`: Express backend handling API routes and static file serving.
- `data/waitlist.json`: Local database (automatically created).
- `public/`: Frontend assets.
  - `index.html`: Main structure and SEO meta tags.
  - `style.css`: Premium styling and animations.
  - `script.js`: Interactive logic and API integration.
  - `assets/`: Images and social preview (OG) tags.

## API Endpoints
- `GET /api/waitlist/stats`: Returns current waitlist metrics.
- `POST /api/waitlist/join`: Validates and adds a new founder to the list.
- `GET /api/waitlist/referred/:code`: Tracks referral link engagement.

---
Built with ❤️ for Indian Founders.
© 2025 FounderMitr.in
