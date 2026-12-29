import { useCallback, useEffect, useState } from "react"

interface AtmosWeatherAppProps {
  onClose: () => void
}

interface WeatherData {
  city: string
  country: string
  tempC: number
  feelsLikeC: number
  humidity: number
  windKmh: number
  pressureHpa: number
  code: number
  isDay: boolean
  daily: {
    date: string
    code: number
    maxC: number
    minC: number
  }[]
}

const PRESET_CITIES = ["Jakarta", "Bandung", "Surabaya", "Denpasar", "Tokyo"]

function weatherInfo(code: number, isDay: boolean): { label: string; icon: string; tone: string } {
  if (code === 0) return { label: "Cerah", icon: isDay ? "☀" : "☾", tone: "clear" }
  if (code <= 3) return { label: "Berawan", icon: isDay ? "⛅" : "☁", tone: "cloud" }
  if (code === 45 || code === 48) return { label: "Berkabut", icon: "🌫", tone: "cloud" }
  if (code >= 51 && code <= 67) return { label: "Hujan Ringan", icon: "🌦", tone: "rain" }
  if (code >= 71 && code <= 77) return { label: "Bersalju", icon: "❄", tone: "cloud" }
  if (code >= 80 && code <= 82) return { label: "Hujan Deras", icon: "🌧", tone: "rain" }
  if (code >= 95) return { label: "Badai Petir", icon: "⛈", tone: "storm" }
  return { label: "Cerah Berawan", icon: "⛅", tone: "cloud" }
}

function formatTemp(c: number, unit: "C" | "F") {
  return unit === "C" ? Math.round(c) : Math.round((c * 9) / 5 + 32)
}

function formatDay(dateStr: string, index: number) {
  if (index === 0) return "Hari ini"
  const d = new Date(`${dateStr}T00:00:00`)
  return d.toLocaleDateString("id-ID", { weekday: "short", day: "numeric" })
}

export function AtmosWeatherApp({ onClose }: AtmosWeatherAppProps) {
  const [query, setQuery] = useState("")
  const [city, setCity] = useState("Jakarta")
  const [unit, setUnit] = useState<"C" | "F">("C")
  const [data, setData] = useState<WeatherData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadWeather = useCallback(async (targetCity: string, signal?: AbortSignal) => {
    const clean = targetCity.trim()
    if (!clean) return
    setLoading(true)
    setError(null)
    try {
      const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(clean)}&count=1&language=id&format=json`,
        { signal },
      )
      if (!geoRes.ok) throw new Error("Gagal mencari lokasi")
      const geoJson = await geoRes.json()
      const place = geoJson.results?.[0]
      if (!place) throw new Error(`Kota "${clean}" tidak ditemukan`)

      const wxRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,wind_speed_10m,surface_pressure&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=5`,
        { signal },
      )
      if (!wxRes.ok) throw new Error("Gagal memuat data cuaca")
      const wx = await wxRes.json()

      const daily = (wx.daily.time as string[]).map((date, idx) => ({
        date,
        code: wx.daily.weather_code[idx] as number,
        maxC: wx.daily.temperature_2m_max[idx] as number,
        minC: wx.daily.temperature_2m_min[idx] as number,
      }))

      setData({
        city: place.name,
        country: place.country || place.admin1 || "",
        tempC: wx.current.temperature_2m,
        feelsLikeC: wx.current.apparent_temperature,
        humidity: wx.current.relative_humidity_2m,
        windKmh: wx.current.wind_speed_10m,
        pressureHpa: wx.current.surface_pressure,
        code: wx.current.weather_code,
        isDay: Boolean(wx.current.is_day),
        daily,
      })
    } catch (err) {
      if ((err as Error).name === "AbortError") return
      setError(err instanceof Error ? err.message : "Terjadi kesalahan saat memuat cuaca")
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    loadWeather(city, controller.signal)
    return () => controller.abort()
  }, [city, loadWeather])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [onClose])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!query.trim()) return
    setCity(query.trim())
    setQuery("")
  }

  const info = data ? weatherInfo(data.code, data.isDay) : { label: "Memuat...", icon: "☁", tone: "cloud" }

  return (
    <div
      className="tm-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="atmos-title"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="tm-shell atmos-shell">
        <header className="tm-header">
          <div>
            <span className="gp-index" style={{ marginBottom: 4 }}>Live Weather App</span>
            <h2 id="atmos-title" className="tm-title">Atmos <em className="gp-serif-italic" style={{ color: "var(--gp-accent)" }}>Weather</em></h2>
          </div>
          <div className="atmos-head-actions">
            <div className="atmos-unit" role="group" aria-label="Satuan suhu">
              <button
                type="button"
                className={unit === "C" ? "is-active" : undefined}
                onClick={() => setUnit("C")}
              >
                °C
              </button>
              <button
                type="button"
                className={unit === "F" ? "is-active" : undefined}
                onClick={() => setUnit("F")}
              >
                °F
              </button>
            </div>
            <button type="button" className="tm-close" onClick={onClose} aria-label="Tutup Atmos Weather">
              ✕
            </button>
          </div>
        </header>

        <form className="atmos-search-row" onSubmit={handleSubmit}>
          <input
            type="search"
            className="tm-input"
            placeholder="Cari kota (mis. Yogyakarta, Singapore, London)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Cari kota"
          />
          <button type="submit" className="tm-add-btn">
            Cari
          </button>
        </form>

        <div className="atmos-presets">
          {PRESET_CITIES.map((preset) => (
            <button
              key={preset}
              type="button"
              className={data?.city.toLowerCase() === preset.toLowerCase() ? "atmos-preset is-active" : "atmos-preset"}
              onClick={() => setCity(preset)}
            >
              {preset}
            </button>
          ))}
        </div>

        {loading && (
          <div className="atmos-state">Mengambil data cuaca terkini untuk {city}...</div>
        )}

        {!loading && error && (
          <div className="atmos-state is-error">
            <p>{error}</p>
            <button type="button" className="tm-clear-btn" onClick={() => loadWeather(city)}>
              Coba lagi
            </button>
          </div>
        )}

        {!loading && !error && data && (
          <>
            <div className={`atmos-hero atmos-tone-${info.tone}`}>
              <div className="atmos-hero-main">
                <div>
                  <p className="atmos-location">{data.city}{data.country ? `, ${data.country}` : ""}</p>
                  <div className="atmos-temp">
                    {formatTemp(data.tempC, unit)}°<span>{unit}</span>
                  </div>
                  <p className="atmos-cond">{info.label}</p>
                </div>
                <div className="atmos-icon" aria-hidden="true">{info.icon}</div>
              </div>

              <div className="atmos-metrics">
                <div className="atmos-metric">
                  <span>Terasa</span>
                  <strong>{formatTemp(data.feelsLikeC, unit)}°{unit}</strong>
                </div>
                <div className="atmos-metric">
                  <span>Kelembapan</span>
                  <strong>{data.humidity}%</strong>
                </div>
                <div className="atmos-metric">
                  <span>Angin</span>
                  <strong>{Math.round(data.windKmh)} km/j</strong>
                </div>
                <div className="atmos-metric">
                  <span>Tekanan</span>
                  <strong>{Math.round(data.pressureHpa)} hPa</strong>
                </div>
              </div>
            </div>

            <div className="atmos-forecast">
              {data.daily.map((day, idx) => {
                const dInfo = weatherInfo(day.code, true)
                return (
                  <div key={day.date} className="atmos-day">
                    <span className="atmos-day-name">{formatDay(day.date, idx)}</span>
                    <span className="atmos-day-ico" aria-hidden="true">{dInfo.icon}</span>
                    <span className="atmos-day-range">
                      <strong>{formatTemp(day.maxC, unit)}°</strong>
                      <span>{formatTemp(day.minC, unit)}°</span>
                    </span>
                  </div>
                )
              })}
            </div>
          </>
        )}

        <footer className="tm-footer">
          <span>Data real-time dari Open-Meteo API</span>
          <span>Atmos Weather</span>
        </footer>
      </div>
    </div>
  )
}
