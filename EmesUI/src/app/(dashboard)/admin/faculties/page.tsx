import FacultiesTable from '@/components/Faculty/FacultyTable'
import React from 'react'
import { getFaculties } from '@/services/api/Faculty'
import AddFacultyModal from '@/components/Faculty/AddFacultyModel'
import Card from '@/components/Cards/page'
import { FaUserGroup } from 'react-icons/fa6'
import { FaChalkboardTeacher } from 'react-icons/fa'

const Facultypage = async () => {
  const faculties = await getFaculties()
  return (
    <div className='flex flex-col gap-3'>
      <div className='flex justify-between gap-3 items-center p-2'>
        <h2 className='font-bold text-3xl'>Faculties</h2>
      </div>
      <div className='grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-5'>
        <Card icon={<FaChalkboardTeacher className='h-6 w-6' />} title="Total Faculties" value={faculties.length} />
      </div>
      <FacultiesTable data={faculties} />
    </div>
  )
}


export default Facultypage
