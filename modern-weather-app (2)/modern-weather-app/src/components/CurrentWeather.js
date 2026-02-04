'use client'

import { formatTime } from '@/utils/formatters'

export default function CurrentWeather({ data }) {
  if (!data) return null

  const { name, country, temp, feelsLike, description, icon, lastUpdated } = data

  return (
    <div className="weather-card rounded-3xl p-8 shadow-xl relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-blue-400/10 to-purple-400/10 dark:from-blue-600/10 dark:to-purple-600/10 rounded-full blur-3xl"></div>
      
      <div className="relative z-10">
        <div className="flex items-start justify-between mb-6">
          <div className="flex-1">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-800 dark:text-white mb-1">
              {name}
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 font-medium">
              {country}
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-500 mt-2">
              Updated: {formatTime(lastUpdated)}
            </p>
          </div>
          
          <div className="flex flex-col items-end">
            <img 
              src={`https://openweathermap.org/img/wn/${icon}@4x.png`}
              alt={description}
              className="w-28 h-28 md:w-32 md:h-32 drop-shadow-2xl"
            />
          </div>
        </div>

        <div className="flex items-end gap-8 mb-4">
          <div>
            <div className="flex items-start">
              <span className="text-7xl md:text-8xl font-display font-bold bg-gradient-to-br from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
                {Math.round(temp)}
              </span>
              <span className="text-4xl md:text-5xl font-display font-semibold text-slate-400 dark:text-slate-600 ml-2 mt-2">
                °C
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-6 pt-4 border-t border-slate-200 dark:border-slate-700">
          <div>
            <p className="text-lg font-semibold text-slate-700 dark:text-slate-300 capitalize mb-1">
              {description}
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Feels like <span className="font-bold text-slate-800 dark:text-slate-200">{Math.round(feelsLike)}°C</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
