'use client'

import React, { useEffect, useState } from 'react'

const CityWeather = () => {
    const [weather, setWeather] = useState({
        city: "Tbilisi",
        temp: 13,
        conditon: "Clear Sky",
    })

    useEffect(() => {
        setTimeout(() => {
            setWeather({
                city: "Tokyo",
                temp: 20,
                conditon: "Sunny",
            })
        }, 2000)
    }, [])

  return (
    <section className='flex flex-col items-center justify-center'>
        <h1 className='text-4xl font-bold'>Weather with Maxo</h1>
        <div className='flex flex-col items-center justify-center'>
            <h1 className='text-xl font-bold'>{weather.city}</h1>
            <h1 className='text-4xl'>{weather.temp}°C</h1>
            <h1 className='text-xl'>{weather.conditon}</h1>
        </div>
    </section>
  )
}

export default CityWeather