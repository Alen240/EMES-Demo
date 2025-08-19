// import React from 'react'

// const DashboardPage= () => {
//   return (
//     <div>DashboardPage</div>
//   )
// }

// export default DashboardPage




'use client'

import React, { useEffect, useState } from 'react'
import Card from '@/components/Cards/page'
import { FaBook, FaChalkboardTeacher } from 'react-icons/fa'
import { FaUserGroup, FaBookOpenReader } from 'react-icons/fa6'
import { getPrograms } from '@/services/api/Program'
import { getFaculties } from '@/services/api/Faculty'
import { getStudents } from '@/services/api/Student'

// Carousel images (replace with your own)
const carouselImages = [
  '/images/uc1.jpg',
  '/images/UC2.avif',
  '/images/uc3.jpeg',
]

const DashboardPage = () => {
  const [courses, setCourses] = useState<any[]>([])
  const [programs, setPrograms] = useState<any[]>([])
  const [faculties, setFaculties] = useState<any[]>([])
  const [students, setStudents] = useState<any[]>([])
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const fetchData = async () => {
     
      setFaculties(await getFaculties())
      setStudents(await getStudents())
      setPrograms(await getPrograms())
    }
    fetchData()
  }, [])

  // Carousel autoplay
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselImages.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="space-y-10 p-6">
      {/* Hero Carousel */}
      <div className="relative w-full h-64 rounded-xl overflow-hidden shadow-lg">
        <img
          src={carouselImages[currentSlide]}
          alt="Campus Slide"
          className="w-full h-full object-cover transition-transform duration-700 ease-in-out hover:scale-105"
        />
        <div className="absolute bottom-4 left-4 bg-black bg-opacity-50 text-white p-4 rounded">
          <h1 className="text-2xl font-bold">Welcome to EMES Dashboard</h1>
          <p className="text-sm"> Manage student marks efficiently</p>
        </div>
      </div>

      {/* Dashboard Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {/* <Card
          icon={<FaBook className="h-6 w-6" />}
          title="Total Courses"
          value={courses.length}
        /> */}
        <Card
          icon={<FaBookOpenReader className="h-6 w-6" />}
          title="Total Programs"
          value={programs.length}
        />
        {/* <Card
          icon={<FaChalkboardTeacher className="h-6 w-6" />}
          title="Total Faculties"
          value={faculties.length}
        /> */}
        <Card
          icon={<FaUserGroup className="h-6 w-6" />}
          title="Total Students"
          value={students.length}
        />
      </div>
    </div>
  )
}

export default DashboardPage
