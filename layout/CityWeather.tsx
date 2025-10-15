'use client'

import React, { useEffect, useState } from 'react'

const CityWeather = () => {
    const [weather, setWeather] = useState({
      city: 'Tbilisi',
      temp: 13,
      condition: 'Clear Sky',
    })
    const [city, setCity] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
  
    async function handleSearch() {
      if (!city) return
      setLoading(true)
      setError('')
  
      try {
        // Step 1: Get latitude and longitude for the city
        const geoRes = await fetch(
          `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}`
        )
        const geoData = await geoRes.json()
  
        if (!geoData.results || geoData.results.length === 0) {
          throw new Error('City not found')
        }
  
        const { latitude, longitude, name } = geoData.results[0]
  
        // Step 2: Fetch weather using coordinates
        const weatherRes = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
        )
        const weatherData = await weatherRes.json()
  
        setWeather({
          city: name,
          temp: weatherData.current_weather.temperature,
          condition: weatherData.current_weather.weathercode.toString(),
        })
      } catch (err: any) {
        setError(err.message || 'Failed to fetch weather')
      } finally {
        setLoading(false)
      }
    }

  return (
    <section className='flex flex-col items-center justify-center'>
        <h1 className='text-4xl font-bold'>Weather with Maxo</h1>
        <div className='flex flex-col items-center justify-center'>
            <h1 className='text-xl font-bold'>{weather.city}</h1>
            <h1 className='text-4xl'>{weather.temp}°C</h1>
            <h1 className='text-xl'>
                {weather.condition === '0' ? "Clear" : `Code ${weather.condition}`}
            </h1>
        </div>

        <div>
        <input type="text"
        className='px-3 py-2 rounded-lg text-black dark:text-white bg-white/80 dark:bg-black/50 focus:outline-none focus:ring-2 focus:ring-blue-500'
        placeholder='Enter-city...'
        value={city}
        onChange={(e) => setCity(e.target.value)}/>

        <button className='ml-2 px-4 py-2 cursor-pointer bg-gray-700 rounded-2xl text-white'
            onClick={handleSearch}>
            {loading ? 'Loading...' : 'Search'}
        </button>
        </div>
        
        {error && <p className='text-red-500 mt-2'>{error}</p>}
    </section>
  )
}

export default CityWeather