import React from 'react'
import StudentListTable from '@/components/Faculty/StudentListTable'
import { getStudents } from '@/services/api/Student'


const StudentListPage = async () => {
    const students = await getStudents()
    return (
        <div className='flex flex-col gap-3'>
            <div className='flex justify-between gap-3 items-center p-2'>
                <h2 className='font-bold text-3xl'>Students</h2>
            </div>
            {/* <StudentListTable data={students} /> */}
            <StudentListTable data={students} />
        </div>
    )
}

export default StudentListPage