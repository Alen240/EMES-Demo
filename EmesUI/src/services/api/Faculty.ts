import { Faculty } from "@/interfaces/Interfaces";
const API_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

if (!API_URL) {
    throw new Error("API_URL is not defined. Please check the environment variable.");
}

// Utility function to validate MongoDB ObjectId format
const isValidObjectId = (id: string): boolean => /^[0-9a-fA-F]{24}$/.test(id);

// Generic function to handle API responses
const handleResponse = async (response: Response) => {
    if (!response.ok) {
        let errorMessage = "An unexpected error occurred.";
        try {
            const errorData = await response.json();
            errorMessage = errorData?.detail || errorMessage;
        } catch {
            errorMessage = response.status === 404 ? "The requested resource was not found." : "Internal server error. Please try again later.";
        }
        throw new Error(errorMessage);
    }
    return response.status !== 204 ? response.json() : null; // Handle no-content responses
};

// Function to add a new faculty member
export const addFaculty = async (faculty: any) => {
    try {
        const response = await fetch(`${API_URL}/faculty/create/`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(faculty),
        });
        const data = await handleResponse(response);
        return data?.message || "Faculty added successfully.";
    } catch (error: any) {
        console.error("Error in addFaculty:", error);
        throw new Error(error.message);
    }
};

// Function to get all faculty members
export const getFaculties = async () => {
    try {
        const response = await fetch(`${API_URL}/faculty/`, {
            method: "GET",
            headers: { "Content-Type": "application/json" },
        });
        return await handleResponse(response);
    } catch (error: any) {
        console.error("Error in getFaculties:", error);
        throw new Error(error.message);
    }
};
export const getAllFaculties = async () => {
    try {
        const response = await fetch(`${API_URL}/faculty/`, {
            method: "GET",
            headers: { "Content-Type": "application/json" },
        });

        if (!response.ok) {
            throw new Error(`Failed to fetch faculties: ${response.statusText}`);
        }

        const faculties = await response.json();
        return faculties; // Assuming API returns an array of faculty objects
    } catch (error: any) {
        console.error("Error in getAllFaculties:", error);
        throw new Error(error.message || "Failed to fetch faculties");
    }
};

// Function to update faculty details
export const updateFaculty = async (faculty_id: string, faculty: any) => {
    if (!isValidObjectId(faculty_id)) {
        throw new Error("Invalid faculty ID format");
    }

    try {
        const response = await fetch(`${API_URL}/faculty/${faculty_id}/`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(faculty),
        });
        const data = await handleResponse(response);
        return data?.message || "Faculty updated successfully.";
    } catch (error: any) {
        console.error("Error in updateFaculty:", error);
        throw new Error(error.message);
    }
};

// Function to delete a faculty member
export const deleteFaculty = async (faculty_id: string) => {
    if (!isValidObjectId(faculty_id)) {
        throw new Error("Invalid faculty ID format");
    }

    try {
        const response = await fetch(`${API_URL}/faculty/${faculty_id}/`, {
            method: "DELETE",
            headers: { "Content-Type": "application/json" },
        });
        await handleResponse(response);
        return "Faculty deleted successfully.";
    } catch (error: any) {
        console.error("Error in deleteFaculty:", error);
        throw new Error(error.message);
    }
};



export const getFacultyById = async (id: string) => {
    console.log("Faculty ID received:", id); // Debugging: check if ID is correct
  
    if (!id || id === 'undefined') {
      console.error("Invalid faculty ID");
      throw new Error("Invalid faculty ID");
    }
  
    try {
      const response = await fetch(`${API_URL}/faculty/${id}/`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
        cache: 'no-store',
      });
  
      if (!response.ok) {
        console.error("Error fetching faculty details:", response.statusText);
        throw new Error("Failed to fetch faculty details");
      }
  
      return await handleResponse(response);
    } catch (error: unknown) {
      if (error instanceof Error) {
        console.error("Error in getFacultyById:", error.message);
        throw new Error(error.message);
      } else {
        console.error("An unknown error occurred");
        throw new Error("An unknown error occurred");
      }
    }
  };