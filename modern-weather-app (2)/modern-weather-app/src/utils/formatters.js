export function formatTime(timestamp) {
  const date = new Date(timestamp)
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  })
}

export function formatHourTime(timestamp) {
  const date = new Date(timestamp)
  const now = new Date()
  
  if (date.toDateString() === now.toDateString()) {
    const hours = date.getHours()
    if (hours === now.getHours()) {
      return 'Now'
    }
  }
  
  return date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    hour12: true
  })
}

export function formatDayName(timestamp) {
  const date = new Date(timestamp)
  const today = new Date()
  const tomorrow = new Date(today)
  tomorrow.setDate(tomorrow.getDate() + 1)
  
  if (date.toDateString() === today.toDateString()) {
    return 'Today'
  }
  
  if (date.toDateString() === tomorrow.toDateString()) {
    return 'Tomorrow'
  }
  
  return date.toLocaleDateString('en-US', { weekday: 'long' })
}
