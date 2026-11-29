# Syntax Studio

Syntax Studio is a personal, beginner-friendly coding companion. It is designed to open straight into learning and writing code, with a simple mobile-first experience.

## Product direction

- Personal app experience: no community, leaderboard, school administration or account setup in the main learning flow.
- Clear starting point: choose a language, open the editor or begin a beginner lesson.
- Lessons explain concepts in plain language, assume no prior experience, show worked examples and provide practice.
- Phone-first interface with an installable Progressive Web App (PWA).
- Code typed in the editor is saved locally on the device and can be downloaded as a source file.

## Language library

The learning library currently includes introductory paths for:
- Python
- JavaScript
- HTML and CSS
- Java
- C and C++
- PHP
- SQL
- TypeScript
- Kotlin
- C#

The Python introduction is the most developed lesson at this milestone. Other language routes currently provide their first introductory lesson and a topic roadmap; their full lesson sequences still need to be written and reviewed.

## Code execution

- Python: Pyodide in a browser Web Worker.
- JavaScript: isolated browser iframe.
- HTML: sandboxed page preview.
- CSS: sandboxed sample-page preview.
- Java, C, C++, PHP, SQL, TypeScript, Kotlin and C#: starter code and editing are available; dedicated execution engines are not connected yet.

The app must never claim that code ran when no runtime is connected. Arbitrary learner code must not be executed directly in the application server process.

## Phone installation

The project includes a web app manifest, app icons, service-worker registration and an app-shell cache. On supported Android browsers, use the browser's Install app / Add to Home screen option. Installation and offline behaviour must still be tested on a physical phone before being called verified.

## Stack

- Next.js App Router
- React 19
- TypeScript
- Browser Web Workers and sandboxed iframes for local execution

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Current milestone

- Personal home screen and searchable language library.
- Beginner introduction routes for the listed languages.
- Expanded plain-language Python foundation lesson with a knowledge check.
- Multi-language editor with Python, JavaScript, HTML and CSS execution/preview.
- Local code persistence and source-file download.
- PWA installation foundation.
- GitHub Actions checks TypeScript and builds the production Next.js app.

## Remaining work

1. Finish and quality-check the first complete learning tracks, beginning with Python, JavaScript, HTML and CSS.
2. Connect secure browser-based or isolated runtimes for additional languages.
3. Improve editor ergonomics on small phones, including keyboard behaviour and multi-file projects.
4. Verify install/update/offline behaviour on Android.
5. Prepare a distributable Android APK after the web app is stable.
6. Test the complete app on a real phone and a low-powered laptop.

## Design principles

- No unnecessary dashboards or complicated navigation.
- Use plain words before technical vocabulary, then explain the vocabulary.
- Every lesson should include an explanation, a worked example, a line-by-line breakdown, guided practice and a practical task.
- Never invent grades, completion, or execution results.
- Preserve learner code locally unless the learner explicitly exports it.
