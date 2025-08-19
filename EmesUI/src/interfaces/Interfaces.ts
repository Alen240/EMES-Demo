export interface Program {
    _id?: string
    program_name: string
    created_at?: string | null
    updated_at?: string | null
}
export interface Course {
    _id?: string
    course_code: string
    course_name: string
    semester: number
    program_id?: string
    created_at?: string | null
    updated_at?: string | null
}


export interface Faculty {
    _id?: string
    user_id?: string | null
    first_name: string
    middle_name?: string
    last_name?: string 
    email: string
    phone_no: string
    gender?: "Male" | "Female" | "Others" | null
    dob?: string | null
    program_id: string
    join_date?: string | null
    end_date?: string | null
    status: "Active" | "Resigned"
    created_at?: string | null
    updated_at?: string | null
}

export interface Student {
    _id?: string | null
    user_id?: string | null
    first_name: string
    middle_name?: string | null
    last_name?: string | null
    email: string
    phone_no: string
    adm_year: string
    gender?: "Male" | "Female" | "Others" | null
    dob?: string | null
    adm_no: string
    reg_no?: string | null
    batch_id?: string | null
    program_id: string
    join_date?: string | null
    end_date?: string | null
    status: "Active" | "Discontinued" | "Completed"
    created_at?: string | null
    updated_at?: string | null
}

// export interface Question {
//     _id?: string | null
//     question_text: string
//     marks: number
//     module: string
//     // type: "MCQ" | "Short Answer" | "Long Answer" | "True/False" // Customize the types as needed
//     created_at?: string | null
//     updated_at?: string | null
//     course_id: string // Link to the course or program the question belongs to
//     semester: string // Semester in which the question is relevant
// }

// src/interfaces/Interfaces.ts
export interface Question {
    semester: string;
    course: string;
    module: string;
    marks: number;
    questions: string[]; // This should be an array of strings
}


export interface User {
    _id?: string
    first_name: string
    middle_name?: string | null
    last_name?: string | null
    email: string
    role: "Admin" | "Faculty" | "Student"
    status: "Active" | "Inactive"
    created_at?: string | null
    updated_at?: string | null
}



export interface Batch {
    _id?: string
    batch_name: string
    faculty_in_charge: string
    program_id?: string | null
    start_date?: string | null
    status: "Active" | "Inactive"
    end_date?: string | null
    created_at?: string | null
    updated_at?: string | null
}

export interface AssignCourse{
    _id?: string
    course_id: string
    batch_id?: string | null
    faculty_id: string
    assigned_date?: string | null
    course?:Course 
}

export interface Mark {
    student_id: string;
    first_internal?: number;
    second_internal?: number;
    assignment_1?: number;
    assignment_2?: number;
    class_performance?: number;
    total_internal_mark: number;
    student?:Student
  }





//corrected   NOW TOday tttt nowwww

// export interface AddMarks {
//   faculty_id?: string;
//   student_id: string;
//   course_id: string;
//   batch_id: string;
//   semester: number;
//   mark_type: "first_internal" | "second_internal" | "assignment1" | "assignment2" | "class_performance";
//   first_internal_mark?: number;
//   second_internal?: number;
//   assignment1_mark?: number;
//   assignment2_mark?: number;
//   class_performance?: number;
//   student?: Student; // Frontend-only
// }


export interface AddMarks {
  faculty_id?: string;
  student_id: string;
  course_id: string;
  batch_id: string;
  semester: number;
  mark_type: "first_internal" | "second_internal" | "assignment1" | "assignment2" | "class_performance";
  first_internal?: number;
  second_internal?: number;
  assignment1?: number;
  assignment2?: number;
  class_performance?: number;
  student?: Student; // Frontend-only
}

export interface MarkRecord extends AddMarks {
  _id: string;
  studentName?: string; // optional if your backend sends it
  courseName?: string;  // optional if your backend sends it
}