'use client'

import { useState, useEffect } from 'react'
import SearchBar from '@/components/SearchBar'
import CurrentWeather from '@/components/CurrentWeather'
import WeatherDetails from '@/components/WeatherDetails'
import HourlyForecast from '@/components/HourlyForecast'
import DailyForecast from '@/components/DailyForecast'
import ThemeToggle from '@/components/ThemeToggle'
import { getCurrentWeather, getForecast } from '@/lib/weatherApi'

export default function Home() {
  const [weatherData, setWeatherData] = useState(null)
  const [forecastData, setForecastData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme')
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    const shouldBeDark = savedTheme === 'dark' || (!savedTheme && prefersDark)
    
    setIsDark(shouldBeDark)
    if (shouldBeDark) {
      document.documentElement.classList.add('dark')
    }

    getUserLocation()
  }, [])

  const getUserLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          fetchWeatherByCoords(position.coords.latitude, position.coords.longitude)
        },
        () => {
          fetchWeatherByCity('Delhi')
        }
      )
    } else {
      fetchWeatherByCity('Delhi')
    }
  }

  const fetchWeatherByCity = async (city) => {
    if (!city.trim()) {
      setError('Please enter a city name')
      return
    }

    setLoading(true)
    setError(null)

    try {
      const [current, forecast] = await Promise.all([
        getCurrentWeather(city),
        getForecast(city)
      ])
      
      setWeatherData(current)
      setForecastData(forecast)
    } catch (err) {
      setError(err.message || 'Failed to fetch weather data')
      setWeatherData(null)
      setForecastData(null)
    } finally {
      setLoading(false)
    }
  }

  const fetchWeatherByCoords = async (lat, lon) => {
    setLoading(true)
    setError(null)

    try {
      const [current, forecast] = await Promise.all([
        getCurrentWeather(null, lat, lon),
        getForecast(null, lat, lon)
      ])
      
      setWeatherData(current)
      setForecastData(forecast)
    } catch (err) {
      setError(err.message || 'Failed to fetch weather data')
      setWeatherData(null)
      setForecastData(null)
    } finally {
      setLoading(false)
    }
  }

  const toggleTheme = () => {
    const newTheme = !isDark
    setIsDark(newTheme)
    
    if (newTheme) {
      document.documentElement.classList.add('dark')
      localStorage.setItem('theme', 'dark')
    } else {
      document.documentElement.classList.remove('dark')
      localStorage.setItem('theme', 'light')
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 transition-colors duration-300">
      <div className="absolute top-0 left-0 right-0 h-[500px] bg-gradient-to-br from-blue-400/20 via-purple-400/10 to-transparent dark:from-blue-900/30 dark:via-purple-900/20 pointer-events-none" />
      
      <div className="relative z-10 container mx-auto px-4 py-8 max-w-7xl">
        <div className="flex justify-between items-center mb-8 animate-fade-in">
          <div>
            <h1 className="text-4xl md:text-5xl font-display font-bold bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
              Weather
            </h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1 font-medium">
              Real-time updates, anywhere
            </p>
          </div>
          <ThemeToggle isDark={isDark} toggleTheme={toggleTheme} />
        </div>

        <div className="mb-8 animate-slide-up">
          <SearchBar onSearch={fetchWeatherByCity} loading={loading} />
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-2xl animate-slide-in">
            <p className="text-red-600 dark:text-red-400 font-medium flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {error}
            </p>
          </div>
        )}

        {loading && (
          <div className="flex justify-center items-center py-20">
            <div className="relative">
              <div className="w-16 h-16 border-4 border-blue-200 dark:border-blue-900 rounded-full"></div>
              <div className="w-16 h-16 border-4 border-blue-600 dark:border-blue-400 rounded-full absolute top-0 left-0 animate-spin border-t-transparent"></div>
            </div>
          </div>
        )}

        {!loading && weatherData && (
          <div className="space-y-6 animate-fade-in">
            <CurrentWeather data={weatherData} />
            <WeatherDetails data={weatherData} />
            {forecastData?.hourly && (
              <HourlyForecast data={forecastData.hourly} />
            )}
            {forecastData?.daily && (
              <DailyForecast data={forecastData.daily} />
            )}
          </div>
        )}

        {!loading && !weatherData && !error && (
          <div className="text-center py-20 animate-fade-in">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 rounded-full mb-6">
              <svg className="w-10 h-10 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
              </svg>
            </div>
            <h2 className="text-2xl font-display font-bold text-slate-800 dark:text-slate-200 mb-2">
              Search for a City
            </h2>
            <p className="text-slate-600 dark:text-slate-400">
              Enter a city name to get started with weather updates
            </p>
          </div>
        )}
      </div>
    </main>
  )
}
