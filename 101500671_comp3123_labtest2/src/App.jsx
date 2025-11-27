import { useEffect, useMemo, useState } from 'react'
import './App.css'

const API_BASE_URL = 'https://api.openweathermap.org/data/2.5/weather'

const FALLBACK_WEATHER = {
  coord: {
    lon: -79.42,
    lat: 43.7,
  },
  weather: [
    {
      id: 800,
      main: 'Clear',
      description: 'clear sky',
      icon: '01n',
    },
  ],
  main: {
    temp: 279.11,
    feels_like: 275.64,
    temp_min: 278.15,
    temp_max: 280.15,
    pressure: 1021,
    humidity: 65,
  },
  visibility: 10000,
  wind: {
    speed: 2.1,
    deg: 163,
  },
  clouds: {
    all: 5,
  },
  dt: 1605226867,
  sys: {
    country: 'CA',
    sunrise: 1605182924,
    sunset: 1605218115,
  },
  timezone: -18000,
  name: 'Toronto',
}

const WeatherStat = ({ label, value, helper }) => (
  <div className="stat-card">
    <p className="stat-label">{label}</p>
    <p className="stat-value">{value}</p>
    {helper ? <p className="stat-helper">{helper}</p> : null}
  </div>
)

const normalizeTemp = (value) => {
  if (value === null || value === undefined) return null
  return value > 150 ? Math.round(value - 273.15) : Math.round(value)
}

const formatLocalTime = (timestamp, timezone) => {
  if (!timestamp || timezone === undefined) return '—'
  const localMillis = (timestamp + timezone) * 1000
  const date = new Date(localMillis)
  return date.toLocaleString(undefined, {
    hour: '2-digit',
    minute: '2-digit',
  })
}

const getIconUrl = (icon) =>
  icon ? `https://openweathermap.org/img/wn/${icon}@2x.png` : ''

function App() {
  const [city, setCity] = useState('Toronto')
  const [query, setQuery] = useState('Toronto')
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY

  useEffect(() => {
    fetchWeather(city)
  }, [city])

  const fetchWeather = async (targetCity) => {
    const trimmedCity = targetCity?.trim() || 'Toronto'
    setLoading(true)
    setError('')

    if (!apiKey) {
      setWeather({ ...FALLBACK_WEATHER, name: trimmedCity })
      setError(
        'Add VITE_OPENWEATHER_API_KEY to a .env file for live data. Showing the sample response instead.'
      )
      setLoading(false)
      return
    }

    try {
      const response = await fetch(
        `${API_BASE_URL}?q=${encodeURIComponent(
          trimmedCity
        )}&appid=${apiKey}&units=metric`
      )

      if (!response.ok) {
        const message =
          response.status === 404
            ? 'City not found. Try another search.'
            : 'Unable to reach the weather service right now.'
        throw new Error(message)
      }

      const data = await response.json()
      setWeather(data)
    } catch (err) {
      setError(err.message)
      setWeather(null)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setCity(query)
  }

  const visibilityKm = useMemo(() => {
    if (weather?.visibility === undefined || weather?.visibility === null)
      return '—'
    return `${(weather.visibility / 1000).toFixed(1)} km`
  }, [weather])

  const windDirection = useMemo(() => {
    if (weather?.wind?.deg === undefined || weather?.wind?.deg === null)
      return '—'
    const deg = weather.wind.deg
    const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW']
    const idx = Math.round(deg / 45) % 8
    return `${dirs[idx]} ${deg}°`
  }, [weather])

  const weatherIcon = getIconUrl(weather?.weather?.[0]?.icon)
  const description = weather?.weather?.[0]?.description

  return (
    <div className="page">
      <div className="orb orb-one" />
      <div className="orb orb-two" />
      <main className="app-shell">
        <header className="header">
          <p className="badge">Student: Lucas Tavares Criscuolo · 101500671</p>
          <h1>SkyCast — Live Weather Dashboard</h1>
          <p className="lede">
            Search any city to view current conditions powered by
            OpenWeatherMap. Data updates each time you search.
          </p>
          <form className="search" onSubmit={handleSubmit}>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by city (e.g., Toronto, Vancouver, Tokyo)"
              aria-label="City name"
              required
            />
            <button type="submit">Get Weather</button>
          </form>
          {error ? <p className="error">{error}</p> : null}
        </header>

        <section className="weather-card">
          {loading ? (
            <div className="loader">Loading weather...</div>
          ) : weather ? (
            <>
              <div className="top-row">
                <div>
                  <p className="eyebrow">Now in</p>
                  <h2 className="location">
                    {weather.name}, {weather.sys?.country || '—'}
                  </h2>
                  <p className="time">
                    Updated {formatLocalTime(weather.dt, weather.timezone)} (
                    local)
                  </p>
                  <p className="description">
                    {description ? description : '—'}
                  </p>
                  <div className="temp-row">
                    <span className="temp">
                      {normalizeTemp(weather.main?.temp)}°C
                    </span>
                    <span className="feels">
                      Feels like {normalizeTemp(weather.main?.feels_like)}°C
                    </span>
                  </div>
                </div>
                <div className="icon-block">
                  {weatherIcon ? (
                    <img src={weatherIcon} alt={description || 'weather icon'} />
                  ) : (
                    <div className="icon-placeholder">⛅</div>
                  )}
                  <p className="condition">{weather.weather?.[0]?.main}</p>
                </div>
              </div>

              <div className="grid">
                <WeatherStat
                  label="High / Low"
                  value={`${normalizeTemp(weather.main?.temp_max)}° / ${normalizeTemp(
                    weather.main?.temp_min
                  )}°`}
                  helper="Today’s range"
                />
                <WeatherStat
                  label="Humidity"
                  value={`${weather.main?.humidity ?? '—'}%`}
                  helper="Moisture in the air"
                />
                <WeatherStat
                  label="Pressure"
                  value={`${weather.main?.pressure ?? '—'} hPa`}
                  helper="Sea-level pressure"
                />
                <WeatherStat
                  label="Wind"
                  value={`${Math.round((weather.wind?.speed ?? 0) * 3.6)} km/h`}
                  helper={windDirection}
                />
                <WeatherStat
                  label="Visibility"
                  value={visibilityKm}
                  helper="Clear view distance"
                />
                <WeatherStat
                  label="Cloud cover"
                  value={`${weather.clouds?.all ?? 0}%`}
                  helper="Cloudiness"
                />
                <WeatherStat
                  label="Sunrise"
                  value={formatLocalTime(weather.sys?.sunrise, weather.timezone)}
                  helper="Local time"
                />
                <WeatherStat
                  label="Sunset"
                  value={formatLocalTime(weather.sys?.sunset, weather.timezone)}
                  helper="Local time"
                />
              </div>
            </>
          ) : (
            <p className="empty">Search for a city to get started.</p>
          )}
        </section>
      </main>
    </div>
  )
}

export default App
