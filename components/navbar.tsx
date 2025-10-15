import React from 'react'
import { ThemeSwitch } from './theme-switch'

const navbar = () => {
  return (
    <nav className='flex justify-start'>
      <ThemeSwitch />
    </nav>
  )
}

export default navbar