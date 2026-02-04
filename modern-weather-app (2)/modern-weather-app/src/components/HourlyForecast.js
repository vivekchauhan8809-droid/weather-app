'use client'

import { formatHourTime } from '@/utils/formatters'

export default function HourlyForecast({ data }) {
  if (!data || data.length === 0) return null

  return (
    <div className="weather-card rounded-3xl p-6 shadow-xl">
      <h3 className="text-xl font-display font-bold text-slate-800 dark:text-white mb-6">
        Hourly Forecast
      </h3>
      
      <div className="overflow-x-auto scrollbar-hide -mx-2 px-2">
        <div className="flex gap-4 min-w-max pb-2">
          {data.slice(0, 24).map((hour, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-24 p-4 rounded-2xl bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800/50 dark:to-slate-700/50 hover:shadow-lg transition-all duration-300 border border-slate-200 dark:border-slate-700 group hover:-translate-y-1"
            >
              <p className="text-sm font-semibold text-slate-600 dark:text-slate-400 mb-3 text-center">
                {formatHourTime(hour.time)}
              </p>
              
              <div className="flex justify-center mb-3">
                <img 
                  src={`https://openweathermap.org/img/wn/${hour.icon}@2x.png`}
                  alt={hour.description}
                  className="w-14 h-14 drop-shadow-lg group-hover:scale-110 transition-transform"
                />
              </div>
              
              <p className="text-2xl font-display font-bold text-center bg-gradient-to-br from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
                {Math.round(hour.temp)}°
              </p>
              
              <p className="text-xs text-slate-500 dark:text-slate-500 text-center mt-2 capitalize truncate">
                {hour.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
