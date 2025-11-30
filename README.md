# 15,000 Marketer App - AI Strategy Generator

A modern React application that uses Google's Gemini 3.0 Pro model to act as a world-class marketing analyst. It generates deep, psychological customer personas and marketing strategies based on your business inputs.

## 🚀 Features

*   **AI-Powered Personas**: Generates detailed customer profiles including psychographics, pain points, and decision-making factors.
*   **Gemini 3.0 Pro**: Utilizes the latest Google AI model for deep reasoning and research.
*   **Client-Side Generation**: Runs entirely in your browser. No backend server required.
*   **Modern UI**: Built with React, Tailwind CSS v4, and Shadcn UI for a beautiful experience.

## 🛠️ Setup & Installation

### 1. Install Dependencies
This project uses `pnpm` (or `npm`). Run the following command in the root directory:

```bash
npm install
```

### 2. Run the Application
Start the development server:

```bash
npm run dev
```

Open your browser to `http://localhost:8080` (or the port shown in your terminal).

## 🔑 API Key Configuration

Since this is a client-side application, it requires a Google Gemini API Key to function.

1.  **Get a Key**: Go to [Google AI Studio](https://aistudio.google.com/app/apikey) and create a free API key.
2.  **Enter Key**: When you first load the app, a dialog box will appear asking for your API Key.
3.  **Automatic Saving**: The app saves this key to your browser's Local Storage, so you don't need to enter it every time you refresh.

*Note: If you need to change the key later, you can clear your browser's local storage for this site.*

## 🏗️ Architecture

*   **Frontend**: React + Vite
*   **Styling**: Tailwind CSS v4 + Shadcn UI
*   **AI Integration**: `@google/genai` SDK calling `gemini-3-pro-preview` directly from the browser.
*   **State Management**: React Hooks (`useState`)

## 📄 License

This project is open source.