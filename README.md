# AI & Robotics Summer Workshop

A responsive Kidrove-inspired workshop page built with React, TypeScript, Tailwind CSS, and Express.

## Features

- Kidrove-style playful layout with colorful branding, workshop cards, and a robotics visual
- Hero section with title, short description, and Enroll Now button
- Workshop details for age group, duration, mode, fee, and start date
- Six learning outcomes
- FAQ accordion with four parent-focused questions
- Registration form with Name, Email, and Phone Number fields
- Client-side validation, loading state, success state, and error state
- Express API endpoint: `POST /api/enquiry`
- Optional MongoDB persistence through `MONGO_URI`

## Tech Stack

- Frontend: React 19, TypeScript, Vite, Tailwind CSS v4
- Backend: Express.js, TypeScript, Mongoose
- Icons: react-icons

## Run Locally

```bash
npm install
npm run dev
```

In a second terminal:

```bash
cd server
npm install
npm run dev
```

The frontend runs at `http://localhost:5173` and the API runs at `http://localhost:5000`. Vite proxies `/api` requests to the backend during development.

You can also run the server from the project root:

```bash
npm run server:dev
```

## Optional MongoDB

Set `MONGO_URI` before starting the server if you want to persist enquiries:

```bash
MONGO_URI=mongodb://localhost:27017/kidrove-workshop npm run server:dev
```

## API

### `POST /api/enquiry`

Required JSON fields:

| Field | Type |
| --- | --- |
| `name` | string |
| `email` | string |
| `phone` | string |

Success response:

```json
{
  "success": true,
  "message": "Enquiry submitted successfully",
  "data": {
    "name": "Parent Name",
    "email": "parent@example.com",
    "phone": "9876543210",
    "submittedAt": "2026-07-15T00:00:00.000Z"
  }
}
```

Validation error:

```json
{
  "success": false,
  "errors": ["Name is required"]
}
```

## Submission

- GitHub Repository Link: add your repository URL
- Live Demo Link: add your deployed Vercel/Netlify URL

## Approach Note

I built the page as a compact React and TypeScript landing page with separate components for navigation, hero, workshop details, outcomes, FAQs, registration, and footer. The design takes cues from Kidrove through bright child-friendly colors, rounded controls, a multicolor wordmark treatment, rolling-hill scenery, and a friendly robotics illustration. Tailwind CSS keeps the layout responsive across mobile and desktop while keeping styles readable inside each component. The form validates required fields on the client and submits to a simple Express endpoint that validates again before returning a success response. MongoDB is optional so the project works immediately, but can persist enquiries when `MONGO_URI` is provided. With more time, I would add automated tests, email notifications, an admin enquiry dashboard, and deployment configuration.
