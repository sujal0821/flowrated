# Flowrated

Flowrated is a premium frontend application for an AI Power Dialer, designed to integrate seamlessly with **n8n** workflows. It provides a modern, dark-mode dashboard for managing calling campaigns and visualizing performance metrics.

## Features

- **Dashboard**:
  - Real-time statistics (Total Calls, Connected, Success Rate).
  - "Start New Campaign" trigger.
  - Recent activity feed.
- **Settings**:
  - Configure your **n8n Webhook URL**.
  - Manage API keys and Sheet URLs (stored locally).
- **Premium UI**:
  - Glassmorphism design.
  - Responsive layout.
  - Smooth animations.

## Tech Stack

- **Framework**: React (via Vite)
- **Styling**: Vanilla CSS (CSS Modules + CSS Variables)
- **Icons**: Lucide React
- **Routing**: React Router DOM

## Getting Started

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Run Development Server**:
    ```bash
    npm run dev
    ```

3.  **Open in Browser**:
    Navigate to `http://localhost:5173`.

## n8n Integration

To connect your n8n workflow:

1.  Open the **Settings** page in Flowrated.
2.  Paste your **n8n Webhook URL** (ensure it's a POST webhook).
3.  Click **Save Configuration**.
4.  The "Start New Campaign" button on the Dashboard will now trigger this webhook.
