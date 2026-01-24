# AuraPic UI

A powerful AI-powered image processing platform built with Nuxt 4.

## Features

- **Dashboard**: Real-time overview of your credits, processing stats, and recent activity.
- **Gallery**: Manage your processed images, download results, and track job status.
- **Studio**: Upload images for AI processing with configurable parameters.
- **Payments**: Secure credit purchase system integrated with Mercado Pago.
  - Real-time credit updates via WebSocket (Socket.IO).
  - Hybrid fallback mechanism for reliable notifications.

## Tech Stack

- **Framework**: [Nuxt 3](https://nuxt.com)
- **UI Library**: [Nuxt UI](https://ui.nuxt.com)
- **Real-time Communication**: [Socket.IO Client](https://socket.io)
- **Payments**: Mercado Pago Integration

## Setup & Installation

1. **Install dependencies**:

   ```bash
   pnpm install
   ```

2. **Configuration**:
   Ensure your `nuxt.config.ts` has the correct `runtimeConfig.public.apiUrl` pointing to your backend (e.g., `http://localhost:3001`).

3. **Run Development Server**:
   ```bash
   pnpm dev
   ```
   The application will be available at `http://localhost:3000`.

## Architecture Overview

### Payments Module

- **Composables**:
  - `usePayments`: Handles fetching packages and creating payment preferences.
  - `useCreditNotifications`: Manages WebSocket connections to listen for `credits:updated` events.
- **Pages**:
  - `/pricing`: Displays available credit packages and initiates purchase.
  - `/payment/success`: Handles successful payments with real-time feedback.
  - `/payment/failure`: Displays error information and retry options.
  - `/payment/pending`: Informational page for asynchronous payments.

### Dashboard & Gallery

- **Dashboard**: Fetches aggregated statistics and recent jobs via `useDashboard`.
- **Gallery**: Lists job history with filtering and pagination via `useJobs`.

## Build & Deploy

Build the application for production:

```bash
pnpm build
```

Preview the production build locally:

```bash
pnpm preview
```
