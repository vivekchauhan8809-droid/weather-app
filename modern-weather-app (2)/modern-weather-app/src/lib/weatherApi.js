const API_KEY = 'a20ea341601fc1e03c55dd10a8f39df9'
const BASE_URL = 'https://api.openweathermap.org/data/2.5'

export async function getCurrentWeather(city, lat, lon) {
  try {
    let url
    if (city) {
      url = `${BASE_URL}/weather?q=${encodeURIComponent(city)}&units=metric&appid=${API_KEY}`
    } else if (lat && lon) {
      url = `${BASE_URL}/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
    } else {
      throw new Error('City name or coordinates required')
    }

    const response = await fetch(url)
    
    if (!response.ok) {
      if (response.status === 404) {
        throw new Error('City not found. Please check the spelling and try again.')
      }
      throw new Error('Failed to fetch weather data. Please try again.')
    }

    const data = await response.json()

    return {
      name: data.name,
      country: data.sys.country,
      temp: data.main.temp,
      feelsLike: data.main.feels_like,
      description: data.weather[0].description,
      icon: data.weather[0].icon,
      humidity: data.main.humidity,
      windSpeed: data.wind.speed,
      pressure: data.main.pressure,
      visibility: data.visibility,
      sunrise: data.sys.sunrise * 1000,
      sunset: data.sys.sunset * 1000,
      lastUpdated: Date.now(),
    }
  } catch (error) {
    throw error
  }
}

export async function getForecast(city, lat, lon) {
  try {
    let url
    if (city) {
      url = `${BASE_URL}/forecast?q=${encodeURIComponent(city)}&units=metric&appid=${API_KEY}`
    } else if (lat && lon) {
      url = `${BASE_URL}/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
    } else {
      throw new Error('City name or coordinates required')
    }

    const response = await fetch(url)
    
    if (!response.ok) {
      if (response.status === 404) {
        throw new Error('City not found. Please check the spelling and try again.')
      }
      throw new Error('Failed to fetch forecast data. Please try again.')
    }

    const data = await response.json()

    const hourlyForecast = data.list.slice(0, 24).map(item => ({
      time: item.dt * 1000,
      temp: item.main.temp,
      description: item.weather[0].description,
      icon: item.weather[0].icon,
    }))

    const dailyMap = {}
    data.list.forEach(item => {
      const date = new Date(item.dt * 1000).toDateString()
      if (!dailyMap[date]) {
        dailyMap[date] = {
          temps: [],
          descriptions: [],
          icons: [],
          date: item.dt * 1000,
        }
      }
      dailyMap[date].temps.push(item.main.temp)
      dailyMap[date].descriptions.push(item.weather[0].description)
      dailyMap[date].icons.push(item.weather[0].icon)
    })

    const dailyForecast = Object.values(dailyMap).slice(0, 7).map(day => {
      const tempMax = Math.max(...day.temps)
      const tempMin = Math.min(...day.temps)
      const mostCommonIcon = day.icons.sort((a, b) =>
        day.icons.filter(v => v === a).length - day.icons.filter(v => v === b).length
      ).pop()
      const mostCommonDesc = day.descriptions.sort((a, b) =>
        day.descriptions.filter(v => v === a).length - day.descriptions.filter(v => v === b).length
      ).pop()

      return {
        date: day.date,
        tempMax,
        tempMin,
        description: mostCommonDesc,
        icon: mostCommonIcon,
      }
    })

    return {
      hourly: hourlyForecast,
      daily: dailyForecast,
    }
  } catch (error) {
    throw error
  }
}
