// "use client";
// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const API_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

// const FacultyProfilePage = () => {
//     const [courses, setCourses] = useState([]);

//     useEffect(() => {
//         const fetchCourses = async () => {
//             try {
//                 const response = await axios.get(`${API_URL}/faculty/courses`, {
//                     headers: {
//                         Authorization: `Bearer ${localStorage.getItem("token")}`,
//                     },
//                 });
//                 setCourses(response.data.courses);
//             } catch (error) {
//                 console.error(
//                     "Error fetching courses:",
//                     error.response?.data?.detail || error.message
//                 );
//             }
//         };

//         fetchCourses();
//     }, []);

//     return (
//         <div>
//             <h1>Faculty Dashboard</h1>
//             <h2>Assigned Courses</h2>
//             <ul>
//                 {courses.length > 0 ? (
//                     courses.map((course, index) => (
//                         <li key={index}>{course.course_name}</li>
//                     ))
//                 ) : (
//                     <p>No courses assigned.</p>
//                 )}
//             </ul>
//         </div>
//     );
// };

// export default FacultyProfilePage; // ✅ Ensure there's a valid default export


"use client";
import { useEffect, useState } from "react";
import { useUser } from "@/hooks/useUser";
import { getCourseAssignedForFaculty } from "@/services/api/Course";
import { toast } from "react-toastify";

const FacultyProfilePage = () => {
    const [courses, setCourses] = useState<any[]>([]);

    const user: any = useUser()

    useEffect(() => {
        const fetchCourses = async () => {
            if (user && user?._id) {
                try {

                    const response = await getCourseAssignedForFaculty(user?._id)
                    console.log("response", response)
                    setCourses(response);
                } catch (error: any) {
                    toast.error(error.message, {
                        autoClose: 2000,
                        position: "top-right",
                    })
                }
            }
        };
        fetchCourses()
    }, [user, user?._id]);



    return (
        <div>
            {courses.map((course) => (
                <div key={course._id}>
                    <p>Course ID: {course.course_id}</p>
                    <p>Faculty ID: {course.faculty_id}</p>
                    <p>Assigned Date: {course.assigned_date}</p>
                </div>
            ))}

        </div>
    );
};

export default FacultyProfilePage;
