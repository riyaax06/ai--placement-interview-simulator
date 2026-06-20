# ElevateAI: AI Placement Interview Simulator

ElevateAI is a premium, interactive mock interview web application designed to help candidates prepare for technical and non-technical placement interviews. 

It is designed as a **pure frontend static application** that can be run completely locally or deployed to platforms like **Render**, **GitHub Pages**, or **Vercel** with zero backend configuration.

---

## Key Features

1. **Dual Intelligence Modes:**
   - **Gemini Live AI Mode:** Uses client-side direct API requests to Google's `gemini-1.5-flash` model for dynamic questions, contextual follow-ups, and thorough custom evaluation reports based on your answers.
   - **Offline Simulator Mode:** Fallback mode with a built-in database of questions across 5 roles (Software Engineer, Frontend Developer, Backend Developer, Data Analyst, and Product Manager) and 3 difficulty levels (Easy, Medium, Hard). Includes an offline heuristics grading engine.
2. **Interactive Audio Interfaces:**
   - **Text-to-Speech (TTS):** The AI interviewer reads questions aloud using native browser audio synthesis (can be toggled on/off in preferences or muted mid-interview).
   - **Speech-to-Text (STT):** Dictate your responses directly through the browser's speech recognition engine with live transcribing overlays.
3. **Scoring Scorecard Dashboard:**
   - Generates progress ring gauges for **Technical Competency**, **Communication**, **Problem Solving**, and **Confidence**.
   - Generates overall strengths and weaknesses reports.
   - Displays a round-by-round breakdown comparing your response with constructive improvement strategies.
4. **Export Readiness:** Clean printable design stylesheets enabling you to download/save your scorecard report directly as a PDF.

---

## How to Run Locally

Since this is a client-side static site, no complex server environment is required:
1. Double-click `index.html` to open the app directly in Google Chrome, Microsoft Edge, Safari, or Mozilla Firefox.
2. *Alternative:* Use the VS Code extension **Live Server** to run it on `http://127.0.0.1:5500`.

---

## Render Deployment Guide (Static Site)

Render offers free hosting for static sites with zero configuration:

1. **Upload your code to GitHub/GitLab:**
   Initialize a git repository in this folder and push it to a new repository on GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit of AI Interview Simulator"
   # Push to your remote repository
   ```
2. **Log into Render:**
   Go to [dashboard.render.com](https://dashboard.render.com) and log in.
3. **Create a New Static Site:**
   - Click the **New +** button and select **Static Site**.
   - Connect your GitHub/GitLab account and select the repository you pushed.
4. **Configure Settings:**
   - **Name:** Choose a unique URL slug (e.g., `elevate-ai-placement-simulator`).
   - **Branch:** `main` (or the default branch of your repo).
   - **Build Command:** *Leave blank* (not required).
   - **Publish Directory:** `.` (or current directory, serves index.html from root).
5. **Deploy:**
   Click **Create Static Site**. Render will build and deploy your simulator in under 30 seconds, providing a public `https://...onrender.com` link.
