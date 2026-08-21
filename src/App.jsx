import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import DayView from './pages/DayView'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/day/:dayId" element={<DayView />} />
    </Routes>
  )
}

export default App
