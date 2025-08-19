
import { Course } from "@/interfaces/Interfaces";
import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

if (!API_URL) {
    throw new Error("API_URL is not defined. Please check the environment variable.");
}

// Helper to safely handle fetch responses
const handleResponse = async (response: Response) => {
    if (!response.ok) {
        let errorMessage = "An unexpected error occurred.";
        try {
            const data = await response.json();
            errorMessage = data?.detail || errorMessage;
        } catch {}
        throw new Error(errorMessage);
    }
    return response.status !== 204 ? response.json() : null;
};

// --- Create Course ---
export const createCourse = async (course: Course) => {
    try {
        const response = await fetch(`${API_URL}/course/create/`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(course),
        });
        const data = await handleResponse(response);
        return data?.message || "Course created successfully";
    } catch (error: any) {
        throw new Error(error.message || "Failed to create course");
    }
};

// --- Get All Courses ---
export const getCourses = async () => {
    try {
        const response = await fetch(`${API_URL}/course/`, {
            method: "GET",
            headers: { "Content-Type": "application/json" },
        });
        return await handleResponse(response);
    } catch (error: any) {
        throw new Error(error.message || "Failed to fetch courses");
    }
};

// --- Get Course By ID ---
export const getCourseById = async (course_id: string) => {
    try {
        const response = await fetch(`${API_URL}/course/${course_id}/`, {
            method: "GET",
            headers: { "Content-Type": "application/json" },
        });
        const data = await handleResponse(response);
        if (!data) throw new Error("Course data is missing");
        return data;
    } catch (error: any) {
        throw new Error(error.message || "Failed to fetch course");
    }
};

// --- Update Course ---
export const updateCourse = async (course_id: string, course: Course) => {
    try {
        const response = await fetch(`${API_URL}/course/${course_id}/`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(course),
        });
        const data = await handleResponse(response);
        return data?.message || "Course updated successfully";
    } catch (error: any) {
        throw new Error(error.message || "Failed to update course");
    }
};

// --- Delete Course ---
export const deleteCourse = async (course_id: string) => {
    try {
        const response = await fetch(`${API_URL}/course/${course_id}/`, {
            method: "DELETE",
            headers: { "Content-Type": "application/json" },
        });
        const data = await handleResponse(response);
        return data?.message || "Course deleted successfully";
    } catch (error: any) {
        throw new Error(error.message || "Failed to delete course");
    }
};

// --- Assign Course ---
export const assignCourse = async (data: any) => {
    try {
        const response = await fetch(`${API_URL}/course/${data.course_id}/assign/`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
        });
        const resData = await handleResponse(response);
        return resData?.message || "Course assigned successfully";
    } catch (error: any) {
        throw new Error(error.message || "Failed to assign course");
    }
};

// --- Get Courses With Faculty Assignments (batch + semester) ---
export const getCoursesWithAssignments = async (semester: number, batch_id: string) => {
    try {
        const response = await axios.get(`${API_URL}/course/course-with-faculty`, {
            params: { semester, batch_id },
        });
        return response.data; // Contains course + faculty_name
    } catch (error: any) {
        console.error("Error fetching courses with assignments:", error?.response?.data || error?.message);
        throw new Error(error?.response?.data?.detail || error?.message || "Failed to fetch courses with assignments");
    }
};

// --- Get Courses Assigned for Faculty ---
export const getCourseAssignedForFaculty = async (user_id: string) => {
    try {
        const response = await fetch(`${API_URL}/course/course_assigned/faculty/${user_id}/`, {
            method: "GET",
            headers: { "Content-Type": "application/json" },
        });
        return await handleResponse(response);
    } catch (error: any) {
        throw new Error(error.message || "Failed to fetch courses for faculty");
    }
};
