import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './Components/Navbar'
import Home from './Components/Home'
import AboutUs from './Components/AboutUs'
import Footer from './Components/Footer'
import Services from './Components/Services'

import { Routes, Route, Link } from "react-router-dom";
import Contact from './Components/Contact'
import BookAnAppoint from './Components/BookAnAppoint'
import PopUp from './Components/PopUp'

function App() {
  
  return (
    <>
     <Navbar/>
     <PopUp/>
     <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/about' element={<AboutUs/>}/>
      <Route path='/service' element={<Services/>}/>
      
      <Route path='/contact' element={<Contact/>}/>
      <Route path='/bookanappointment' element={<BookAnAppoint/>}/>
     </Routes>
     <Footer/>
    </>
  )
}

export default App
