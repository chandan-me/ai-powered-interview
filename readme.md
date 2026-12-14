# Interview AI

Interview AI is a full-stack interview preparation platform that generates
personalized interview reports from a candidate's resume, self-description,
and job description.

The backend is built with Node.js and Express, stores data in MongoDB, and
uses Google Gemini or OpenRouter to generate structured reports and
ATS-friendly resumes. The frontend is built with React and Vite.

## Features

- User registration and login with JWT authentication
- Secure logout with token blacklisting
- Resume PDF upload and text extraction
- AI-generated match score
- Technical and behavioral interview questions with answer guidance
- Skill-gap analysis
- Day-by-day interview preparation plans
- AI-generated, downloadable resume PDFs
- Protected interview report pages

## Tech Stack

### Frontend

- React 19
- Vite 7
- React Router
- Axios
- Sass

### Backend

- Node.js
- Express 5
- MongoDB and Mongoose
- JSON Web Tokens
- bcryptjs
- Multer
- pdf-parse
- Zod
- Google GenAI or OpenRouter
- Puppeteer

## Project Structure

```text
backend/
  config/       Database configuration
  controllers/  Request and response handlers
  middlewares/  Authentication and file upload middleware
  models/       Mongoose data models
  routes/       Authentication and interview endpoints
  services/     AI and PDF generation services
  app.js        Express application setup
  server.js     Application entry point

frontend/
  src/
    features/auth/        Login, registration, and authentication context
    features/interview/   Home, interview report, and API integration
    app.routes.jsx        Application routes
```

## Prerequisites

- Node.js 20 or newer
- npm
- MongoDB Atlas or a local MongoDB instance
- Google Gemini API key or OpenRouter API key
- Chrome/Chromium dependencies for Puppeteer PDF generation

## Environment Variables

Create `backend/.env`:

```env
MONGO_URI=mongodb://127.0.0.1:27017/interview-ai
JWT_SECRET=replace-with-a-long-random-secret

# Choose: google or openrouter
AI_PROVIDER=google

# Used when AI_PROVIDER=google
GOOGLE_GENAI_API_KEY=your-google-api-key
GOOGLE_MODEL=gemini-3-flash-preview

# Used when AI_PROVIDER=openrouter
OPENROUTER_API_KEY=your-openrouter-api-key
OPENROUTER_MODEL=openai/gpt-4o-mini
OPENROUTER_SITE_URL=http://localhost:5173
OPENROUTER_APP_NAME=Interview AI
```

Set `AI_PROVIDER=openrouter` to use OpenRouter. If it is not set, the backend
automatically selects OpenRouter when `OPENROUTER_API_KEY` exists; otherwise,
it selects Google Gemini.

Never commit `.env` or real API keys to source control.

## Installation

Install the backend dependencies:

```bash
cd backend
npm install
```

Install the frontend dependencies:

```bash
cd frontend
npm install
```

## Running the Application

Start the backend:

```bash
cd backend
npm run dev
```

The API runs at `http://localhost:3000`.

In another terminal, start the frontend:

```bash
cd frontend
npm run dev
```

Vite prints the local frontend URL, usually `http://localhost:5173`.

## API Routes

### Authentication

| Method | Route | Authentication | Description |
| --- | --- | --- | --- |
| POST | `/api/auth/register` | Public | Register a user |
| POST | `/api/auth/login` | Public | Log in a user |
| GET | `/api/auth/logout` | Public | Log out and blacklist the JWT |
| GET | `/api/auth/get-me` | Required | Get the current user |

### Interviews

| Method | Route | Authentication | Description |
| --- | --- | --- | --- |
| POST | `/api/interview/` | Required | Generate an interview report |
| GET | `/api/interview/report/:interviewId` | Required | Get one interview report |
| GET | `/api/interview/` | Required | Get all reports for the current user |
| POST | `/api/interview/resume/pdf/:interviewReportId` | Required | Generate an optimized resume PDF |

The report-generation request is sent as `multipart/form-data` and uses the
following fields:

- `resume`: PDF resume file
- `selfDescription`: Candidate details
- `jobDescription`: Target job description

The authentication token is handled through an HTTP cookie.

## Available Scripts

### Backend

- `npm run dev` - Start the server with Nodemon
- `npm start` - Start the server with Node.js

### Frontend

- `npm run dev` - Start the Vite development server
- `npm run build` - Create a production build
- `npm run lint` - Run ESLint
- `npm run preview` - Preview the production build

## Resume-Worthy Project Summary

- Built a full-stack MERN interview preparation application with React, Vite,
  Node.js, Express, and MongoDB.
- Implemented JWT cookie authentication, password hashing, protected routes,
  and logout token blacklisting.
- Integrated Google Gemini and OpenRouter for structured interview report
  generation.
- Added PDF resume parsing and ATS-oriented resume PDF generation with
  Puppeteer.
- Designed modular REST APIs, Mongoose models, authentication middleware,
  and service-layer AI integrations.
