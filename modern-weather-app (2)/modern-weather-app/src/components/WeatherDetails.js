'use client'

import { formatTime } from '@/utils/formatters'

export default function WeatherDetails({ data }) {
  if (!data) return null

  const { humidity, windSpeed, pressure, visibility, sunrise, sunset } = data

  const details = [
    {
      label: 'Humidity',
      value: `${humidity}%`,
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
        </svg>
      ),
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      label: 'Wind Speed',
      value: `${windSpeed} m/s`,
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
        </svg>
      ),
      gradient: 'from-green-500 to-emerald-500'
    },
    {
      label: 'Pressure',
      value: `${pressure} hPa`,
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      label: 'Visibility',
      value: `${(visibility / 1000).toFixed(1)} km`,
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        </svg>
      ),
      gradient: 'from-orange-500 to-amber-500'
    },
    {
      label: 'Sunrise',
      value: formatTime(sunrise),
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      ),
      gradient: 'from-yellow-500 to-orange-500'
    },
    {
      label: 'Sunset',
      value: formatTime(sunset),
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
        </svg>
      ),
      gradient: 'from-indigo-500 to-purple-500'
    },
  ]

  return (
    <div className="weather-card rounded-3xl p-6 shadow-xl">
      <h3 className="text-xl font-display font-bold text-slate-800 dark:text-white mb-6">
        Weather Details
      </h3>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {details.map((detail, index) => (
          <div 
            key={index}
            className="group p-4 rounded-2xl bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800/50 dark:to-slate-700/50 hover:shadow-lg transition-all duration-300 border border-slate-200 dark:border-slate-700"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className={`inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br ${detail.gradient} text-white mb-3 group-hover:scale-110 transition-transform`}>
              {detail.icon}
            </div>
            <p className="text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
              {detail.label}
            </p>
            <p className="text-lg font-display font-bold text-slate-800 dark:text-white">
              {detail.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
