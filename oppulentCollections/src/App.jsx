import {BrowserRouter as Router, Routes, Route } from "react-router-dom"
import './App.css'
import LandingPage from './LandingPage/LandingPage'
import Home from './Components/Home'
import Bathroom from './Components/Bathroom'
import ProductDetail from "./Components/productDetails"
import Bedroom from "./Components/Bedroom"
import Kitchen from "./Components/Kitchen"

function App() {

  return (
    
      <Routes>
        <Route path="/" element={<LandingPage/>} />
        <Route path="/home" element={<Home/>} />
        <Route path="/bath" element={ <Bathroom/>}/>
        <Route  path="/bedroom" element={ <Bedroom/> }/>
        <Route path="/kitchen" element={ <Kitchen/>}/>
        <Route path="/product/:productId" element={<ProductDetail />} />
      </Routes>

  )
}

export default App
