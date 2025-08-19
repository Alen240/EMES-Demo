import UsersTable from '@/components/Users/UsersTable'
import { getUsers } from '@/services/api/Users'
import React from 'react'

const UsersPage = async () => {
  const users = await getUsers()
  return (
    <div className='flex flex-col gap-3'>
      <div className='flex justify-between gap-3 items-center p-2'>
        <h2 className='font-bold text-3xl'>Users</h2>
      </div>
      <UsersTable data={users} />
    </div>
  )

}

export default UsersPage