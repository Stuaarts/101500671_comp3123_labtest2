# 101500671_comp3123_labtest2 – Weather App

React/Vite weather dashboard that searches any city and shows current conditions from OpenWeatherMap. Includes icons, theming, search interactivity, and responsive layout.

- **Student:** Lucas Tavares Criscuolo
- **Student ID:** 101500671
- **API:** OpenWeatherMap (current weather endpoint)

## Features
- City search with live API calls and graceful fallback to the provided sample response when no API key is present.
- Displays key data: temperature, feels-like, highs/lows, description, icon, humidity, pressure, wind speed/direction, visibility, sunrise/sunset, and cloud cover.
- Modern gradient UI, weather icon support, responsive grid, and friendly error states.
- React hooks (`useState`, `useEffect`, `useMemo`) and props via the `WeatherStat` component to present each metric.

## Getting Started
1) Install dependencies
```bash
cd 101500671_comp3123_labtest2
npm install
```

2) Add your API key<br>
Create a `.env` file in the project root with:
```bash
VITE_OPENWEATHER_API_KEY=YOUR_KEY_HERE
```
Without this key the app still renders using the bundled sample response, but live data requires the key.

3) Run the dev server
```bash
npm run dev
```
Visit the printed localhost URL. Use the search bar to load another city.

4) Build for production
```bash
npm run build
npm run preview   # optional local preview of the build
```

## API Details
- Endpoint: `https://api.openweathermap.org/data/2.5/weather`
- Example: `https://api.openweathermap.org/data/2.5/weather?q=Toronto&appid=YOUR_KEY&units=metric`
- Weather icons: `https://openweathermap.org/img/wn/{icon}@2x.png`

## Deployment (Vercel example)
1) Push this repo to GitHub (keep the repo name `101500671_comp3123_labtest2`).  
2) In Vercel: New Project → import the repo.  
3) Set environment variable `VITE_OPENWEATHER_API_KEY` in Vercel project settings.  
4) Deploy (Vercel auto-runs `npm install` and `npm run build`).  
5) Share the live URL in your submission and screenshots.

## Screenshots & Postman
- Add UI screenshots (desktop + mobile) to `docs/screenshots/` and reference them here. Example: `![App UI](docs/screenshots/app.png)`.
- Include Postman screenshots showing a successful GET request to the OpenWeatherMap endpoint you used (with your API key hidden). Place them in `docs/postman/`.

## Submission Notes
- Zip the project as `101500671_comp3123_labtest2` **without** `node_modules`.
- Submit the zip, GitHub link, hosting link, and the screenshots document per the rubric.

## Stack
- React 19 + Vite
- CSS (custom theming, responsive grid)
