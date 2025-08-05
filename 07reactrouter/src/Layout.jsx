import React from 'react'
import Header from './compnents/Header/Header'
import Footer from './compnents/Footer/Footer'
import { Outlet } from 'react-router-dom'

function Layout() {
  return (
    <>
    <Header />
    <Outlet />
    <Footer />
    
    </>
  )
}

export default Layout