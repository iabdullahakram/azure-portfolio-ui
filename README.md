# Azure Cloud Portfolio & Client Inquiry UI (`azure-portfolio-ui`)

Responsive React frontend for **Abdullah Chaudhary's** Cloud & DevOps portfolio, featuring a live client inquiry form and lead management dashboard backed by a load-balanced Node.js API on Azure.

## Features
- **Portfolio Showcase:** Highlights Cloud, DevOps, and Full-Stack engineering expertise.
- **Interactive Inquiry Form:** Visitors can submit project inquiries (`POST /api/tasks`), triggering real-time Azure Function notifications.
- **Lead Management Board:** View incoming inquiries (`GET /api/tasks`), mark as reviewed (`PATCH /api/tasks/:id`), or remove (`DELETE /api/tasks/:id`).
- **Load Balancer Telemetry:** Displays the exact backend VM Scale Set instance hostname that served the latest API request.

## Environment Variables
Create a `.env` file based on `.env.example`:
- `VITE_API_URL`: Base URL of the backend API (e.g., `http://localhost:5000` or `https://api.abdullahchaudhary.me`)

## Local Development
```bash
cp .env.example .env
npm install
npm run dev