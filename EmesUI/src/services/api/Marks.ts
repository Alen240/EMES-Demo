import { AddMarks } from "@/interfaces/Interfaces";
import { getCourseAssignedForFaculty } from "./Course";
import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

if (!API_URL) {
  throw new Error("NEXT_PUBLIC_BACKEND_URL is not defined in environment variables.");
}

/* Create a new mark entry */

export const createMarks = async (markData: AddMarks) => {
  try {
    const response = await fetch(`${API_URL}/addmarks/create/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(markData),
    });

    if (!response.ok) {
      let errorMsg = "Failed to create marks.";
      try {
        const error = await response.json();
        errorMsg = error.detail || JSON.stringify(error);
      } catch {
        errorMsg = await response.text();
      }
      throw new Error(errorMsg);
    }

    return await response.json();
  } catch (error: any) {
    console.error("Error creating marks:", error);
    throw error;
  }
};

/* Fetch marks with optional filters */

export const getMarks = async (filters: Partial<AddMarks>) => {
  try {
    const queryParams = new URLSearchParams(
      Object.entries(filters)
        .filter(([_, value]) => value !== undefined && value !== null)
        .map(([key, value]) => [key, String(value)])
    ).toString();

    const response = await fetch(`${API_URL}/addmarks/get/?${queryParams}`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    });

    if (!response.ok) {
      let errorMsg = "Failed to fetch marks.";
      try {
        const error = await response.json();
        errorMsg = error.detail || JSON.stringify(error);
      } catch {
        errorMsg = await response.text();
      }
      throw new Error(errorMsg);
    }

    const data = await response.json();
    return data.data || [];
  } catch (error: any) {
    console.error("Error fetching marks:", error);
    throw error;
  }
};

/* Update marks by ID */
export const updateMarks = async (markId: string, updatedData: AddMarks) => {
  try {
    const response = await fetch(`${API_URL}/addmarks/update/${markId}/`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedData),
    });

    if (!response.ok) {
      let errorMsg = "Failed to update marks.";
      try {
        const error = await response.json();
        errorMsg = error.detail || JSON.stringify(error);
      } catch {
        errorMsg = await response.text();
      }
      throw new Error(errorMsg);
    }

    return await response.json();
  } catch (error: any) {
    console.error("Error updating marks:", error);
    throw error;
  }
};

/* Delete marks by ID */

export const deleteMarks = async (markId: string) => {
  try {
    const response = await fetch(`${API_URL}/addmarks/delete/${markId}/`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
    });

    if (!response.ok) {
      let errorMsg = "Failed to delete marks.";
      try {
        const error = await response.json();
        errorMsg = error.detail || JSON.stringify(error);
      } catch {
        errorMsg = await response.text();
      }
      throw new Error(errorMsg);
    }

    return await response.json();
  } catch (error: any) {
    console.error("Error deleting marks:", error);
    throw error;
  }
};

/*Get marks only for the courses assigned to a specific faculty */

export const getMarksForFaculty = async (facultyId?: string): Promise<AddMarks[]> => {
  if (!facultyId) {
    console.warn("⚠️ getMarksForFaculty called with undefined facultyId");
    return [];
  }

  try {
    console.log("Fetching assigned courses for faculty:", facultyId);

    const assignedCourses = await getCourseAssignedForFaculty(facultyId);
    if (!Array.isArray(assignedCourses) || assignedCourses.length === 0) {
      console.warn(` No courses assigned for faculty ${facultyId}`);
      return [];
    }

    // Only use course_id (ignore _id if present)
    const assignedCourseIds = assignedCourses
      .map((c: any) => String(c.course_id))
      .filter(Boolean);


    const fetchedMarks: AddMarks[] = await getMarks({ faculty_id: facultyId });

    // Normalize IDs and filter only marks for assigned courses
    const filteredMarks = fetchedMarks
      .map(mark => ({
        ...mark,
        student_id: String(mark.student_id),
        course_id: String(mark.course_id),
        batch_id: String(mark.batch_id),
      }))
      .filter(mark => assignedCourseIds.includes(mark.course_id));

    console.log("Filtered marks for assigned courses:", filteredMarks);

    return filteredMarks;
  } catch (error: any) {
    console.error("Error fetching marks for faculty:", error.message || error);
    return [];
  }
};
