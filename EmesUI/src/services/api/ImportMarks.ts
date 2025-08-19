import axios from "axios";
const API_URL = process.env.NEXT_PUBLIC_BACKEND_URL;
type CurrentState = { success: boolean; error: boolean; message: string };
export const getMarks = async (courseId: string, semester: number) => {
  try {
    const response = await fetch(
      `${API_URL}/marks/?course_id=${courseId}&semester=${semester}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.detail || "Failed to load marks");
    }

    return await response.json();
  } catch (error: any) {
    throw new Error(error.message || "An error occurred while fetching marks.");
  }
};






export const getTotalMarks = async (courseId: string, semester: number) => {
  try {
    const response = await fetch(
      `${API_URL}/marks/total?course_id=${courseId}&semester=${semester}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.detail || "Failed to fetch total marks");
    }

    return await response.json();
  } catch (error: any) {
    console.error("Error fetching total marks:", error);
    throw new Error(error.message || "An error occurred while fetching total marks.");
  }
};

export const uploadMarks = async (
  formData: FormData,
  course_id: string,
  mark_type: string,
  batch_id: string,
  semester: number
) => {
  try {
    const response = await fetch(
      `${API_URL}/marks/upload?course_id=${course_id}&mark_type=${mark_type}&batch_id=${batch_id}&semester=${semester}`,
      {
        method: "POST",
        body: formData,
      }
    );

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.detail || "Failed to upload marks");
    }

    return await response.json();
  } catch (error: any) {
    const message =
      typeof error?.message === "string"
        ? error.message
        : JSON.stringify(error);
    throw new Error(message || "An unexpected error occurred while uploading marks.");
  }
};



export const importMarks = async (currentState: CurrentState, formData: FormData) => {
  const file = formData.get('file') as File
  if (!file) {
      return {
          success: false,
          error: true,
          message: 'No file selected.',
      }
  }
  try {
      const buffer = await file.arrayBuffer()
      const blob = new Blob([buffer], { type: file.type })

      const axiosFormData = new FormData()
      axiosFormData.append('file', blob, file.name)
      axiosFormData.append('course_id', formData.get('course_id') as string)
      axiosFormData.append('batch_id', formData.get('batch_id') as string)
      axiosFormData.append('semester', String(formData.get('semester')));
      axiosFormData.append('mark_type', formData.get('mark_type') as string)
      for (const [key, value] of axiosFormData.entries()) {
        console.log(key, value);
      }
      
      const response = await axios.post(`${API_URL}/marks/upload/`, axiosFormData, {
          headers: {
              'Content-Type': 'multipart/form-data',
          },
      })
      return {
          success: true,
          error: false,
          message: response.data.message,
      }

  } catch (error) {
      if (error instanceof Error) {
          return {
              success: false,
              error: true,
              message: error.message,
          }
      }
      else {
          return {
              success: false,
              error: true,
              message: "Unknown Error Occurred",
          }
      }
  }
}







