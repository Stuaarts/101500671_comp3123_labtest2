# 101500671_comp3123_labtest2 – Weather App

React/Vite weather dashboard that searches any city and shows current conditions from OpenWeatherMap. Includes icons, theming, search interactivity, and responsive layout.

- **Student:** Lucas Tavares Criscuolo
- **Student ID:** 101500671
- **API:** OpenWeatherMap 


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
Without this key, the app still renders using the bundled sample response, but live data requires the key.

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
