# extreme-weather-alert-
A responsive Extreme Weather Alert web application that provides real-time weather information, location-based weather warnings, active alerts, and safety tips to help people stay informed and prepared for severe weather conditions.

## Features
- **Active alerts:** headline, event, severity, affected areas, start time, expiry time, description and safety instructions.
- **Search and filter** alerts by area/event and by severity. Expired alerts are hidden automatically.
- **No-alerts message** when there are no active alerts (or none match the search).
- **Safety tips** (before / during / after) for storms, heavy rain and flooding, strong winds, extreme heat, and snow and ice, with links to the official sources (US National Weather Service, Ready.gov, UK Met Office).

## Project structure
```
index.html    page layout
style.css     styles
js/data.js    sample alert data + safety tips (arrays of objects)
js/app.js     filters, sorts and displays alerts; safety tip tabs
```

## Run locally
```
npx http-server -p 8000
```
Then open http://localhost:8000 (or just double-click `index.html`).
