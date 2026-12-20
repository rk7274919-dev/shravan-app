# Shravan roadmap

## Milestone 1: Product surface ✅
All seven screens built and clickable in five languages, with sample data from `public/data.js`: Home, Companionship, Medicines & Health, Volunteer View, Emergency Help, Pension Corner and Schemes. Voice navigation, read-aloud, simple mode, high contrast and text size are included.

## Milestone 2: Accounts and roles
- Sign-in for seniors (phone number or simple PIN), family members and volunteers (Netlify Identity).
- Roles: `senior`, `family`, `volunteer`. Volunteer View is only shown to volunteers.
- Profile: name, age, language, city, emergency contacts.

## Milestone 3: Data model and persistence
- Netlify Database (Postgres + Drizzle) tables: users, medicines, dose_logs, health_readings, companion_requests, volunteers, ratings, events, event_rsvps, pension_credits.
- Netlify Functions API that replaces each fixture in `data.js` one at a time.

## Milestone 4: Companionship matching
- Real request lifecycle (open → accepted → done → rated), with volunteers matched by language and distance.
- Volunteer ratings feed the sort order. Event RSVPs are saved and counted.

## Milestone 5: Reminders and alerts
- Scheduled functions for medicine reminders, skip alerts to family and refill alerts.
- Notification channel (SMS / WhatsApp / push) chosen with the product owner.

## Milestone 6: Real SOS
- After the countdown, send the alert to family and nearby volunteers with location, and keep a log of each alert.

## Milestone 7: Content and languages
- Translate the scheme details, tips, pension documents and volunteer notes into Tamil, Bengali and Marathi (they are in English and Hindi now).
- Have the scheme rules and benefits reviewed against official sources, and move scheme content into the database so it can be updated without a deploy.
- Optional: an editor for pension details (amount, bank, PPO) entered by the senior or family.
