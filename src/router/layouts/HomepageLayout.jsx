import React from 'react'
import { Outlet } from 'react-router-dom'
import Footer from '../components/Footer'
import Navbar from '../components/Navbar'


const HomepageLayout = () => {
  return (
    <>
      <Navbar />
      <main className="pt-20"></main>
      <Outlet/>
      <Footer/>
    </>
  )
}

export default HomepageLayout