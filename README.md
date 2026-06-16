# StudySync

StudySync is a premium AI-powered study platform with a clean frontend/backend separation.

## Architecture
- `frontend/` contains the Next.js app, UI pages, styles, and client-side vanilla JavaScript.
- `backend/` contains the Express API server, local JSON data storage, file upload support, and AI endpoints.

## Features
- Premium dark-mode UI with glassmorphism and smooth animations
- Login/Register authentication with JSON-backed user storage
- Notes upload and management
- AI summary generation and quiz creation with OpenAI integration
- Study groups, progress tracking, and admin user monitoring
- Separate frontend and backend layers for clean architecture

## Run Locally
1. Install dependencies for the root and each layer:
   ```bash
   npm install
   cd frontend && npm install
   cd ../backend && npm install
   ```
2. Add your OpenAI key if available:
   ```bash
   setx OPENAI_API_KEY "your_key_here"
   ```
3. Start both servers from the root:
   ```bash
   npm run dev
   ```
4. Open `http://localhost:3000`

## Backend API
- Frontend proxy is configured in `frontend/next.config.js` so `/api/*` calls route to `http://localhost:4000`
- Backend stores runtime data in `backend/data/*.json`
- Uploads are stored in `backend/uploads/`

## Notes
- If `OPENAI_API_KEY` is not set, AI endpoints return fallback demo content.
- Use the admin panel at `/admin` to inspect registered users.
