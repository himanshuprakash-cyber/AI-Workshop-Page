# AI & Robotics Summer Workshop – Landing Page

A responsive workshop landing page built for Kidrove, featuring an enrolment form with backend API integration.

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS v4
- **Backend**: Express.js, TypeScript, Mongoose (optional MongoDB)
- **Icons**: react-icons

## Getting Started

### Prerequisites

- Node.js 18+ installed

### Install & Run

```bash
# frontend
npm install
npm run dev

# backend (separate terminal)
cd server
npm install
npm run dev
```

Frontend runs on `http://localhost:5173` and the API on `http://localhost:5000`.

Vite proxies `/api` requests to the backend automatically during development.

### MongoDB (optional)

To persist form submissions, set `MONGO_URI` before starting the server:

```bash
MONGO_URI=mongodb://localhost:27017/kidrove-workshop npm run dev
```

## Project Structure

```
├── src/
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── WorkshopDetails.tsx
│   │   ├── LearningOutcomes.tsx
│   │   ├── FAQ.tsx
│   │   ├── RegistrationForm.tsx
│   │   └── Footer.tsx
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── server/
│   └── src/
│       ├── index.ts
│       ├── routes/enquiry.ts
│       └── middleware/validate.ts
├── index.html
├── vite.config.ts
└── tsconfig.json
```

## API Endpoint

### POST `/api/enquiry`

| Field | Type   | Required |
|-------|--------|----------|
| name  | string | yes      |
| email | string | yes      |
| phone | string | yes      |

**Success (200)**
```json
{
  "success": true,
  "message": "Enquiry submitted successfully",
  "data": { "name": "...", "email": "...", "phone": "...", "submittedAt": "..." }
}
```

**Validation Error (400)**
```json
{
  "success": false,
  "errors": ["Name is required", "Invalid email format"]
}
```

## Features

- Sticky navigation with mobile hamburger menu
- Animated hero section with gradient text and floating blobs
- Workshop details cards with hover effects
- Learning outcomes grid
- Accordion FAQ section
- Registration form with client-side + server-side validation
- Loading spinner during form submission
- Success state with confirmation
- Fully responsive across devices

## Approach Note

I started by studying the Kidrove website to understand their design language — clean layouts, approachable colors, and sections that guide parents through the information naturally. I chose Vite with React and TypeScript for a fast dev experience and type safety. Tailwind CSS v4 handles the styling with a custom theme that matches the purple-indigo palette seen on similar ed-tech platforms. The backend is a straightforward Express setup with validation middleware separated into its own file for cleanliness. MongoDB integration is optional so the app works out of the box without any database config. If I had more time, I'd add unit tests for the API, integrate email notifications on enquiry submission, add an admin dashboard to view submissions, and implement proper SEO with react-helmet.
