import React from 'react'
import Home from './componentes/Home'
import Navbar from './componentes/Navbar'
import Footer from './componentes/Footer'
import Register from './componentes/Register'
import Login from './componentes/Login'
import './App.css'

const App =()=> {

  return (
    <>
      <Navbar/>
      <Login/>
      {/* <Register/> */}
      {/* <Home/> */}
      <Footer/>
    </>
  )
}

export default App
