# Shravan — a companion for seniors

Shravan is a gentle, large-text companion app for senior citizens in India. It works in English, Hindi, Tamil, Bengali and Marathi and has:

- **Home**: a greeting, four large pastel tiles, voice navigation ("medicines", "pension", "help"), today's reminders, alerts and a healthy ageing tip that can be read aloud.
- **Companionship**: ask for a call, visit, walk or errand help; volunteers sorted by language match, with ratings; rate your last visit; join community events.
- **Medicines & Health**: today's medicines with Taken and Skip buttons, tablets-left bars and refill alerts, a health log with a trend chart for blood pressure, sugar and weight, and healthy ageing tips.
- **Volunteer View**: what a volunteer sees: nearby requests with language matches first, plus Accept and Not now buttons. Accepting a request updates the senior's screen.
- **Emergency Help**: an SOS button (also floating on every screen) with a 5-second cancel countdown, helpline numbers you can tap to call (112, 108, 14567 Elderline, 100, 1930) and personal contacts.
- **Pension Corner**: next credit date, monthly amount, life certificate status, credit history table and the documents needed to keep the pension.
- **Schemes**: a welfare schemes finder with search, categories, an age and BPL eligibility check, read-aloud, "ask a volunteer to help me apply", and detail pages (who is eligible, benefits, how to apply, documents needed).

Accessibility controls in the header: A− / A+ text size, Simple mode (fewer controls, bigger tiles), High contrast, and the language picker. These choices are remembered on the device.

## Technology

A plain HTML, CSS and JavaScript site with no build step, deployed on Netlify (`publish = "public"`).

- `public/index.html`: layout and styles
- `public/i18n.js`: all interface text in five languages
- `public/data.js`: **sample data** for every screen (medicines, readings, volunteers, events, pension, schemes)
- `public/app.js`: routing, rendering and interactions
- Browser Web Speech API for voice input and read-aloud (works best in Chrome on Android or desktop)

## Run locally

Serve the `public` folder with any static server, for example:

```bash
npx netlify dev        # or: npx serve public
```

## Status and roadmap

The full product surface works and is clickable, using sample data. Changes you make (requests, readings, joined events) last until the page is reloaded. Next up are real accounts, a database, and real notifications for SOS and reminders. See [PLAN.md](PLAN.md).
