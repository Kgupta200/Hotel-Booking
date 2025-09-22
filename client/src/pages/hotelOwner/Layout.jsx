import React from 'react'
import Navbar from '../../components/hotelOwner/Navbar'
import SideBar from '../../components/hotelOwner/SideBar'
import { Outlet } from 'react-router-dom'

const Layout = () => {
  return (
    <div className='flex flex-col h-screen'>
        <Navbar/>
        <div className='flex h-full'>
          <SideBar/>
          <div className='flex- p-4 pt-10 md:px-10 h-ful'>
            <Outlet></Outlet>
          </div>
        </div>
    </div>
  )
}

export default Layout