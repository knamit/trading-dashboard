"use client"; 

import React from 'react'
import { loginWithOAuth } from '../../action/loginwithOAuth'

const page = () => {
  return (
    <div>
        <button onClick={async () => await loginWithOAuth("google")}>
            Login with Google
        </button>
    </div>
  )
}

export default page
