
import { Faculty } from "@/interfaces/Interfaces";

const API_URL = process.env.NEXT_PUBLIC_BACKEND_URL;
export const addFaculty = async (faculty: any) => {
    try {
        const response = await fetch(`${API_URL}/faculty/create/`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(faculty),
        });

        if (response.ok) {
            const data = await response.json();
            return data.message;
        } else {
            const errorData = await response.json();
            throw new Error(errorData.detail);
        }
    } catch (error: any) {
        throw new Error(error.message);
    }
};

export const getFaculties = async () => {
    try {
        const response = await fetch(`${API_URL}/faculty/`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            },
        });

        if (response.ok) {
            const data = await response.json();
            return data;
        } else {
            const errorData = await response.json();
            throw new Error(errorData.detail);
        }
    } catch (error: any) {
        if (error.name === 'TypeError') {
            throw new Error("Server is currently unavailable. Please try again later.");
        }
        throw new Error(error.message || 'An unknown error occurred.');
    }
};

export const addUser = async (user: any) => {
    try {
        const response = await fetch(`${API_URL}/user/create/`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(user),
        });

        if (response.ok) {
            const data = await response.json();
            return data.message;
        } else {
            const errorData = await response.json();
            throw new Error(errorData.detail);
        }
    } catch (error: any) {
        throw new Error(error.detail);
    }
};

export const getUsers = async () => {
    try {
        const response = await fetch(`${API_URL}/user/`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            },
        });

        if (response.ok) {
            const data = await response.json();
            return data;
        } else {
            const errorData = await response.json();
            throw new Error(errorData.detail);
        }
    } catch (error: any) {
        if (error.name === 'TypeError') {
            throw new Error("Server is currently unavailable. Please try again later.");
        }
        throw new Error(error.message || 'An unknown error occurred.');
    }
};
