export const getLocationService = () => {
  return new Promise((resolve, reject) => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          resolve({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracy: position.coords.accuracy
          })
        },
        (error) => {
          console.log('Geolocation error:', error)
          resolve({
            latitude: 40.7128,
            longitude: -74.0060,
            accuracy: null
          })
        }
      )
    } else {
      resolve({
        latitude: 40.7128,
        longitude: -74.0060,
        accuracy: null
      })
    }
  })
}

export const getNearbyInstallations = (type, limit = 6) => {
  const { nearbyInstallations } = require('../data/energyData')
  
  if (type === 'all') {
    return nearbyInstallations.slice(0, limit)
  }
  
  return nearbyInstallations.filter(installation => installation.type === type).slice(0, limit)
}

export const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371
  const dLat = (lat2 - lat1) * Math.PI / 180
  const dLon = (lon2 - lon1) * Math.PI / 180
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return (R * c).toFixed(1)
}
