

const API_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

if (!API_URL) {
    throw new Error("NEXT_PUBLIC_BACKEND_URL environment variable is not defined.");
}

export const addStudent = async (student: any) => {
    try {
        const response = await fetch(`${API_URL}/students/create/`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(student),
        });

        if (!response.ok) {
            // Try to parse error response, fallback to generic error if parsing fails
            let errorMessage = "An error occurred while adding student.";
            try {
                const errorData = await response.json();
                errorMessage = errorData?.detail || errorMessage;
            } catch {
                errorMessage = "Server returned an invalid response.";
            }
            throw new Error(errorMessage);
        }

        const data = await response.json();
        return { message: data.message || "Student added successfully", student_id: data.student_id };

    } catch (error: unknown) {
        if (error instanceof Error) {
            if (error.message.includes("Failed to fetch")) {
                return "Network error: Unable to reach the server. Please try again later.";
            }
            return error.message;
        }
        return "An unknown error occurred while adding student.";
    }
};

// Function where toast is used
import { toast } from "react-toastify";

const handleAddStudent = async (filteredData: any) => {
    try {
        const response = await addStudent(filteredData);
        if (response) {
            // Ensure response is a string before passing to toast
            const message = typeof response === "string" ? response : response.message;
            toast.success(message, {
                autoClose: 2000,
                position: "top-right"
            });
        }
    } catch (error) {
        toast.error(error instanceof Error ? error.message : "An error occurred while adding the student.");
    }
};


export const getStudents = async () => {
    try {
        const apiUrl = `${API_URL}/students/`;
        // console.log("Fetching students from:", apiUrl);  // Log the URL being requested
        
        const response = await fetch(apiUrl, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            },
        });

        if (response.ok) {
            const data = await response.json();
            console.log("Fetched students data:", data);  // Log the fetched data
            return data;
        } else {
            const errorData = await response.json().catch(() => {
                throw new Error("Error response is not in JSON format.");
            });
            throw new Error(errorData?.detail || "An error occurred while fetching students.");
        }
    } catch (error: any) {
        if (error instanceof Error) {
            if (error.message.includes("Failed to fetch")) {
                throw new Error("Network error: The server might be down. Please try again later.");
            }
            return error.message || "An unknown error occurred while fetching students.";
        }
        throw new Error("An unknown error occurred while fetching students.");
    }
};
