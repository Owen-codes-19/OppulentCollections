import {Routes, Route } from "react-router-dom"
import './App.css'
import LandingPage from './LandingPage/LandingPage'
import Home from './Components/Home'

function App() {

  return (
    <Routes>
      <Route path="/" element={<LandingPage/>} />
      <Route path="/home" element={<Home/>} />
    </Routes>
  )
}

export default App
