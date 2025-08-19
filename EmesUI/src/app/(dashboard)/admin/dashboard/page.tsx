
// import React from 'react'
// import Card from '@/components/Cards/page'
// import { getBatches } from '@/services/api/Batch'
// import { getPrograms } from '@/services/api/Program'
// import { getFaculties } from '@/services/api/Faculty'
// import { getStudents } from '@/services/api/Student'
// import { FaBookJournalWhills, FaBookOpenReader, FaGraduationCap } from 'react-icons/fa6'
// import { FaChalkboardTeacher } from 'react-icons/fa'

// const AdminDashboard = async () => {
//   const batches = await getBatches()
//   const programs = await getPrograms()
//   const faculties = await getFaculties()
//   const students = await getStudents()

//   return (
//     <div>
//       {/* <h1 className='font-bold text-3xl'>Admin Dashboard</h1> */}
//       <div className='flex flex-col gap-3'>
//         <div className='flex gap-3 items-center p-2'>
//           <h2 className='font-bold text-3xl'>Statistics</h2>
//         </div>
//         <div className='grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-5'>
//           <Card icon={<FaBookJournalWhills className='h-6 w-6' />} title="Total Batches" value={batches.length} />
//           <Card icon={<FaBookOpenReader className='h-6 w-6' />} title="Total Programs" value={programs.length} />
//           <Card icon={<FaChalkboardTeacher className='h-6 w-6' />} title="Total Faculties" value={faculties.length} />
//           <Card icon={<FaGraduationCap className='h-6 w-6' />} title="Total Students" value={students.length} />
//         </div>
//       </div>
//     </div>

    
//   )
// }

// export default AdminDashboard






import React from 'react'
import Card from '@/components/Cards/page'
import { getBatches } from '@/services/api/Batch'
import { getPrograms } from '@/services/api/Program'
import { getFaculties } from '@/services/api/Faculty'
import { getStudents } from '@/services/api/Student'
import { FaBookJournalWhills, FaBookOpenReader, FaGraduationCap } from 'react-icons/fa6'
import { FaChalkboardTeacher } from 'react-icons/fa'

const AdminDashboard = async () => {
  const batches = await getBatches()
  const programs = await getPrograms()
  const faculties = await getFaculties()
  const students = await getStudents()

  return (
    <div className="flex flex-col gap-6 p-4">
      {/* Statistics Section */}
      <div className='flex gap-3 items-center p-2'>
        <h2 className='font-bold text-3xl'>Statistics</h2>
      </div>

      <div className='grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-5'>
        <Card
          icon={<FaBookJournalWhills className='h-6 w-6' />}
          title="Total Batches"
          value={batches.length}
        />
        <Card
          icon={<FaBookOpenReader className='h-6 w-6' />}
          title="Total Programs"
          value={programs.length}
        />
        <Card
          icon={<FaChalkboardTeacher className='h-6 w-6' />}
          title="Total Faculties"
          value={faculties.length}
        />
        <Card
          icon={<FaGraduationCap className='h-6 w-6' />}
          title="Total Students"
          value={students.length}
        />
      </div>

      {/* Welcome Section */}
      <div className="mt-6 p-6 bg-indigo-50 rounded-xl shadow-md">
        <h3 className="text-xl font-bold mb-2">Welcome, Admin!</h3>
        <p>
          Manage batches, programs, faculties, and students efficiently.
        </p>
      </div>
    </div>
  )
}

export default AdminDashboard
