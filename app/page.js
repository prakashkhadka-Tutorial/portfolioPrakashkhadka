'use client'
import React, { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Header from './components/Header'
import About from './components/About'
import Services from './components/Services'
import Work from './components/Work'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function Home() {
  // true = dark, false = light, null = still loading
  const [isDarkMode, setIsDarkMode] = useState(true)

  useEffect(() => {
    setIsDarkMode(localStorage.theme === 'dark')

    const onClick = (e) => {
      const button = e.target.closest('button')
      const isMoon =
        e.target.closest('img[src*="moon"]') ||
        button?.querySelector('img[src*="moon"]')

      if (isMoon) setIsDarkMode((prev) => !prev)
    }

    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  useEffect(() => {
    if (isDarkMode === null) return

    document.documentElement.classList.toggle('dark', isDarkMode)
    localStorage.theme = isDarkMode ? 'dark' : ''
  }, [isDarkMode])

  return React.createElement(
    React.Fragment,
    null,
    React.createElement(Navbar),
    React.createElement(Header),
    React.createElement(About),
    React.createElement(Services),
    React.createElement(Work),
    React.createElement(Contact),
    React.createElement(Footer)
  )
}