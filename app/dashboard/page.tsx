import { logout } from '@/action/logout'
import React from 'react'
import LogoutButton from './_components/logoutButton';
import { getUser } from '@/src/services/users';


export default async function page() {

  const user = await getUser();
  return (
    <div>
      {JSON.stringify(user)}
    <LogoutButton />
    </div>
  )
}

