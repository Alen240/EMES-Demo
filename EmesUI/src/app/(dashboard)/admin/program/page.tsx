import Card from '@/components/Cards/page'
import ProgramsTable from '@/components/Programs/ProgramsTable'
import { getPrograms } from '@/services/api/Program'
import React from 'react'
import { FaBookOpenReader } from 'react-icons/fa6'

const ProgramsPage = async () => {
  const programs = await getPrograms()

  return (
    <div className='flex flex-col gap-3'>
      <div className='flex gap-3 items-center p-2'>
        <h2 className='font-bold text-3xl'>Programs</h2>
      </div>
      <div className='grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-5'>
        <Card icon={<FaBookOpenReader className='h-6 w-6'/>} title="Total Programs" value={programs.length} />
      </div>
      <ProgramsTable data={programs} />
    </div>
  )
}

export default ProgramsPage
