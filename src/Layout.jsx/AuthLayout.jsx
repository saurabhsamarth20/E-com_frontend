
import React from 'react'
import { Outlet } from 'react-router-dom'
import StickyNavbar from "../Common/Header"

function AuthLayout() {
  return (
    <div>
        <StickyNavbar/>
        <Outlet/>
    </div>
  )
}

export default AuthLayout