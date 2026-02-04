'use client'

import { formatDayName } from '@/utils/formatters'

export default function DailyForecast({ data }) {
  if (!data || data.length === 0) return null

  return (
    <div className="weather-card rounded-3xl p-6 shadow-xl">
      <h3 className="text-xl font-display font-bold text-slate-800 dark:text-white mb-6">
        7-Day Forecast
      </h3>
      
      <div className="space-y-3">
        {data.map((day, index) => (
          <div
            key={index}
            className="flex items-center justify-between p-4 rounded-2xl bg-gradient-to-r from-slate-50 to-slate-100/50 dark:from-slate-800/50 dark:to-slate-700/30 hover:shadow-md transition-all duration-300 border border-slate-200 dark:border-slate-700 group hover:-translate-x-1"
          >
            <div className="flex items-center gap-4 flex-1">
              <div className="w-20 font-display font-bold text-slate-700 dark:text-slate-300">
                {formatDayName(day.date)}
              </div>
              
              <div className="flex items-center gap-3">
                <img 
                  src={`https://openweathermap.org/img/wn/${day.icon}@2x.png`}
                  alt={day.description}
                  className="w-12 h-12 drop-shadow-lg group-hover:scale-110 transition-transform"
                />
                <p className="text-sm text-slate-600 dark:text-slate-400 capitalize hidden sm:block">
                  {day.description}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
                <span className="text-sm font-medium text-slate-600 dark:text-slate-400">
                  {Math.round(day.tempMin)}°
                </span>
              </div>
              
              <div className="w-24 h-2 bg-gradient-to-r from-blue-400 via-yellow-400 to-red-400 rounded-full relative overflow-hidden">
                <div className="absolute inset-0 bg-white/30 dark:bg-black/30"></div>
              </div>
              
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                </svg>
                <span className="text-lg font-display font-bold text-slate-800 dark:text-white">
                  {Math.round(day.tempMax)}°
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
