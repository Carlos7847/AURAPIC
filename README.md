# AuraPic UI

A powerful AI-powered image processing platform built with Nuxt 4.

## Features

- **Dashboard**: Real-time overview of your credits, processing stats, and recent activity.
- **Gallery**: Manage your processed images, download results, and track job status.
- **Studio**: Upload images for AI processing with real-time progress updates.
- **Payments**: Secure credit purchase system integrated with Mercado Pago.
- **Zero Polling Architecture**:
  - Real-time updates for both **Jobs** and **Credits** via WebSocket.
  - Efficient event-driven design (no polling intervals).

## Tech Stack

- **Framework**: [Nuxt 3](https://nuxt.com)
- **UI Library**: [Nuxt UI](https://ui.nuxt.com)
- **Real-time Communication**: [Socket.IO Client](https://socket.io) (Namespaces: `/jobs`)
- **Payments**: Mercado Pago Integration

## Setup & Installation

1. **Install dependencies**:

   ```bash
   pnpm install
   ```

2. **Configuration**:
   Ensure your `nuxt.config.ts` has the correct `runtimeConfig.public.apiUrl` and `wsUrl` pointing to your backend (e.g., `http://localhost:3001`).

3. **Run Development Server**:
   ```bash
   pnpm dev
   ```
   The application will be available at `http://localhost:3000`.

## Architecture Overview

### Real-time Notifications (WebSocket)

The application uses a **Zero Polling** strategy relying entirely on WebSockets:

- **Namespace**: `/jobs`
- **Events**:
  - `job:status`: Triggered when image processing status changes (queued → processing → completed).
  - `credits:updated`: Triggered when a payment is confirmed.
- **Composables**:
  - `useJobNotifications`: Manages real-time job updates.
  - `useCreditNotifications`: Manages real-time balance updates.

### Payments Module

- **Composables**:
  - `usePayments`: Handles fetching packages and creating payment preferences.
- **Pages**:
  - `/pricing`: Displays available credit packages and initiates purchase.
  - `/payment/success`: Automatically confirms credits via WebSocket event.

### Dashboard & Studio

- **Dashboard**: Aggregates live stats via reactive composables.
- **Studio**: Submits jobs and waits for `job:status` events to trigger completion state instantly.
- **Gallery**: Auto-refreshes job list based on WebSocket events.

## Build & Deploy

Build the application for production:

```bash
pnpm build
```

Preview the production build locally:

```bash
pnpm preview
```
