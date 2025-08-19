import { Question } from "@/interfaces/Interfaces";

const API_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

// Ensure questions is a list of strings
const validateQuestion = (question: Question) => {
    if (!Array.isArray(question.questions)) {
        throw new Error("Questions must be an array.");
    }
    if (!question.questions.every((q) => typeof q === "string")) {
        throw new Error("Each question must be a string.");
    }
};

export const createQuestion = async (question: Question) => {
    try {
        validateQuestion(question);  // Validate the question format before sending

        const response = await fetch(`${API_URL}/question/create/`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(question),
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

export const getQuestions = async () => {
    try {
        const response = await fetch(`${API_URL}/question/`, {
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
        throw new Error(error.message);
    }
};

export const updateQuestion = async (question_id: any, question: Question) => {
    try {
        validateQuestion(question);  // Validate the question format before sending

        const response = await fetch(`${API_URL}/question/${question_id}/`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(question),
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

export const deleteQuestion = async (question_id: any) => {
    try {
        const response = await fetch(`${API_URL}/question/${question_id}/`, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
            },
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
