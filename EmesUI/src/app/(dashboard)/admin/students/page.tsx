import React from 'react'
import StudentsTable from '@/components/Student/StudentsTable'
import { getStudents } from '@/services/api/Student'

import { FaUserGroup } from 'react-icons/fa6'
import Card from '@/components/Cards/page'


const StudentsPage = async () => {
    const students = await getStudents()
    return (
        <div className='flex flex-col gap-3'>
            <div className='flex justify-between gap-3 items-center p-2'>
                <h2 className='font-bold text-3xl'>Students</h2>
            </div>
            <div className='grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-5'>
                <Card icon={<FaUserGroup className='h-6 w-6'/>} title="Total Students" value={students.length} />
            </div>
            <StudentsTable data={students} />
        </div>
    )
}

export default StudentsPage

