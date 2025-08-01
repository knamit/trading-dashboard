"use client"; 
import { logout } from '@/action/logout'
import React from 'react'

const LogoutButton = () => {
  return (
    <div>
     <button onClick={async () => await logout()}> Logout </button>
    </div>
  )
}

export default LogoutButton
