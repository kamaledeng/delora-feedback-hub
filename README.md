# Delora Builder Feedback Hub

Community-built feedback hub for Delora builders.

## Features

- Official Delora resource directory
- EVM wallet connect and page-level disconnect
- Discord and X username capture
- A/B/C/D product feedback survey
- Feedback summary generator
- Google Apps Script submit flow to a public Google Sheet
- Thank-you state after submit
- Share to X and view public sheet links

## Local Run

```bash
npm start
```

Open `http://localhost:4173`.

## Vercel Deploy

Use these settings if Vercel asks:

- Framework Preset: Other
- Build Command: `npm run build`
- Output Directory: `dist`

## Google Sheets

Paste `google-apps-script/Code.gs` into Apps Script, deploy it as a Web App, then use the `/exec` URL in the app.

## Test

```bash
npm test
```
