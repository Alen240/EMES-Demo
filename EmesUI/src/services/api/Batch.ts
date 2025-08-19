


const API_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

export const createBatch = async (batch: any) => {
    try {
        if (batch.faculty_in_charge) {
           
            const isValidObjectId = /^[0-9a-fA-F]{24}$/.test(batch.faculty_in_charge);
            
            if (!isValidObjectId) {
                throw new Error("Invalid faculty ID format. Must be a 24-character hexadecimal string.");
            }
        } else {
            batch.faculty_in_charge = null;  
        }

        const response = await fetch(`${API_URL}/batch/create/`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(batch),
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.detail || "Failed to create batch");
        }

        return await response.json();
    } catch (error: any) {
        throw new Error(error.message || "An error occurred while creating the batch.");
    }
};

export const getBatches = async () => {
    try {
        const response = await fetch(`${API_URL}/batch/`, {
            method: "GET",
            headers: { "Content-Type": "application/json" },
        });

        const textData = await response.text(); // Read response as text first

        try {
            const data = JSON.parse(textData); // Try parsing JSON
            if (response.ok) return data.length > 0 ? data : [];
            throw new Error(data.detail || "Failed to fetch batches.");
        } catch (jsonError) {
            throw new Error(`Invalid JSON response: ${textData}`);
        }

    } catch (error: any) {
        throw new Error(error.message || "An error occurred while fetching batches.");
    }
};

export const deleteBatch = async (batch_id: string) => {
    try {
        const response = await fetch(`${API_URL}/batch/${batch_id}/`, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
            },
        });

        if (response.ok) {
            const data = await response.json();
            if (!data || data.deleted_count !== 1) {
                throw new Error("Batch deletion failed!");
            }
            return data.message;
        } else {
            const errorData = await response.json();
            throw new Error(errorData.detail || "Failed to delete batch");
        }
    } catch (error: any) {
        throw new Error(error.message || "An unexpected error occurred");
    }
};

export const updateBatch = async (batch_id: string, batch: any) => {
    try {
        const response = await fetch(`${API_URL}/batch/${batch_id}/`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(batch),
        });
        if (response.ok) {
            const data = await response.json();
            return data.message;
        } else {
            const errorData = await response.json();
            throw new Error(errorData.detail || "Failed to update batch");
        }
    } catch (error: any) {
        throw new Error(error.message || "An unexpected error occurred");
    }
};

const fetchFaculty = async (facultyId: string) => {
    try {
        const response = await fetch(`${API_URL}/faculty/${facultyId}`);
        if (!response.ok) throw new Error("Failed to fetch faculty");
        
        const data = await response.json();
        if (!data || Object.keys(data).length === 0) throw new Error("Faculty data is empty");
        
        return data;
    } catch (error) {
        console.error("Error fetching faculty:", error);
        return null;
    }
};

