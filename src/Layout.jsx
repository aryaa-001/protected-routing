import React from 'react'
import { Outlet } from 'react-router-dom'
import Navigation from './Components/Navigation'

const Layout = () => {
  return (
    <div className='h-screen w-full flex gap-5'>
        <div>
            <Navigation />
        </div>
        <div className='p-10 w-full'>
            <Outlet />
        </div>
    </div>
  )
}

export default Layout