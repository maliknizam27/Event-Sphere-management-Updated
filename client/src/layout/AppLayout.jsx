import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from '../app/base/Navbar'
import Footer from '../app/base/Footer'

const AppLayout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />
      <main className="flex-1 flex flex-col">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default AppLayout
