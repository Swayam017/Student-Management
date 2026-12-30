# Studently — Student Manager

A React + React Context API student-management dashboard with a reusable add/edit modal rendered through React Portal, localStorage persistence, search/filter, and an optional Gemini AI student-support insight feature.

## Requirements

- Node.js 18+ (the server uses the built-in `fetch` API)
- npm

## Run the frontend

```bash
npm install
npm run dev
```

Open the Vite URL shown in the terminal (normally http://localhost:5173).

Student records are stored in the browser's localStorage, so they remain after refresh on the same browser/device. This is a frontend learning project, not a multi-user database-backed application.

## Enable the AI feature (optional)

1. Create an API key in Google AI Studio.
2. Copy `.env.example` to a new file named `.env`.
3. Put your key in `.env`:

```env
GEMINI_API_KEY=your_real_key
PORT=5000
```

4. Start the API server in a second terminal:

```bash
npm run server
```

5. Keep the Vite frontend running and click **Generate insights**.

The key stays on the server and is not exposed in frontend code. Do not commit `.env` to Git.

## Main concepts

- `src/context/StudentContext.jsx`: shared student state and CRUD functions.
- `src/components/StudentModal.jsx`: one form for both create and update; uses `createPortal`.
- `src/components/StudentTable.jsx`: student list and row actions.
- `src/components/AIInsights.jsx`: optional AI insights UI.
- `server/index.js`: Gemini API endpoint.

## Validation / behavior

- Name, 10-digit mobile number, and address are required.
- Email is optional but validated when entered.
- Edit opens the same modal with the selected student's details filled in.
- Add/edit/delete updates are persisted to localStorage.
- Delete asks for confirmation.
