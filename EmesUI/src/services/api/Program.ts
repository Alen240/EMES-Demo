import { Program } from "@/interfaces/Interfaces";

const API_URL = process.env.NEXT_PUBLIC_BACKEND_URL

export const createProgram = async (program: Program) => {
    try {
        const response = await fetch(`${API_URL}/program/create/`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(program),
        });
        if (response.ok) {
            const data = await response.json()
            return data.message
        }
        else {
            const errorData = await response.json()
            throw new Error(errorData.detail)
        }
    }
    catch (error: any) {
        throw Error(error.message)
    }
}

export const getPrograms = async () => {
    try {
        const response = await fetch(`${API_URL}/program/`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            },
        });
        if (response.ok) {
            const data = await response.json()
            return data
        }
        else {
            const errorData = await response.json()
            throw new Error(errorData.detail)
        }

    }
    catch (error: any) {
        throw Error(error.message)
    }
}

export const updateProgram = async (program_id: any, program: Program) => {
    try {
        const response = await fetch(`${API_URL}/program/${program_id}/`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(program),
        });
        if (response.ok) {
            const data = await response.json()
            return data.message
        }
        else {
            const errorData = await response.json()
            throw new Error(errorData.detail)
        }

    }
    catch (error: any) {
        throw Error(error.message)
    }
}

export const deleteProgram = async(program_id: any) => {
    try {
        const response = await fetch(`${API_URL}/program/${program_id}/`, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
            },
        });
        if (response.ok) {
            const data = await response.json()
            return data.message
        }
        else {
            const errorData = await response.json()
            throw new Error(errorData.detail)
        }
    }
    catch (error: any) {
        throw Error(error.message)
    }
}