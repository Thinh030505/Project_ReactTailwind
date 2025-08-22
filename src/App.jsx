import { useState } from 'react'
import './App.css'
import { Link } from 'react-router-dom'
import { Outlet } from 'react-router-dom'
import My_example from './view/My_example'
import Header from './component/Layout/Header'
import Home from './component/Pages/Home'
import Footer from './component/Layout/Footer'
function App() {
  return (
    <>
      <header>
        <Header />
        <Home />
        <Footer />
        {/* <Link to="/"></Link>
        <Link to="/Home"></Link>
        <Link to="/Footer"></Link>
        <Link to=""></Link> */}
      </header >
      <Outlet />
    </>
  )
}

export default App
