


// "use client";

// import React, { useState, useEffect } from "react";
// import { Modal, ModalContent, ModalHeader, ModalBody, ModalFooter } from "@heroui/react";
// import { Input, Select, SelectItem, Button } from "@heroui/react";
// import { FaPlus } from "react-icons/fa6";
// import axios from "axios";
// import { getCourseAssignedForFaculty } from "@/services/api/Course";
// import { useUser } from "@/hooks/useUser";
// import { toast, ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

// // Mark types
// const markTypes = [
//   { key: "first_internal", label: "First Internal" },
//   { key: "second_internal", label: "Second Internal" },
//   { key: "assignment1", label: "Assignment 1" },
//   { key: "assignment2", label: "Assignment 2" },
//   { key: "class_performance", label: "Class Performance" },
// ];

// interface AddMarksModalProps {
//   isOpen: boolean;
//   onClose: () => void;
//   onSuccess?: () => void;
//   studentData?: any;
// }

// export default function AddMarksModal({ isOpen, onClose, onSuccess, studentData }: AddMarksModalProps) {
//   const user: any = useUser();

//   const [formData, setFormData] = useState({
//     student_id: "",
//     batch_id: "",
//     semester: 1,
//     course_id: "",
//     course_name: "",
//     faculty_id: "",
//     faculty_name: "",
//     mark_type: "",
//     first_internal_mark: undefined as number | undefined,
//     second_internal: undefined as number | undefined,
//     assignment1_mark: undefined as number | undefined,
//     assignment2_mark: undefined as number | undefined,
//     class_performance: undefined as number | undefined,
//   });

//   const [courses, setCourses] = useState<any[]>([]);

//   // Initialize student data and fetch courses
//   useEffect(() => {
//     if (!studentData || !user?._id) return;

//     const fetchCourses = async () => {
//       try {
//         const assignedCourses = await getCourseAssignedForFaculty(user._id);

//         if (assignedCourses.length > 0) {
//           setCourses(assignedCourses);
//           const firstCourse = assignedCourses[0];

//           setFormData(prev => ({
//             ...prev,
//             student_id: studentData.id || studentData._id, // ✅ ensure student_id exists
//             batch_id: studentData.batch?.id || studentData.batch_id,
//             course_id: firstCourse.course_id,
//             course_name: firstCourse.course?.course_name || "Unknown",
//             faculty_id: firstCourse.faculty_id,
//             faculty_name: firstCourse.faculty_name || "Unknown",
//           }));
//         } else {
//           setCourses([]);
//           setFormData(prev => ({
//             ...prev,
//             student_id: studentData.id || studentData._id,
//             batch_id: studentData.batch?.id || studentData.batch_id,
//             course_id: "",
//             course_name: "Not assigned",
//             faculty_id: "",
//             faculty_name: "Not assigned",
//           }));
//         }
//       } catch (err) {
//         console.error("Error fetching courses:", err);
//         toast.error("Failed to fetch assigned courses");
//       }
//     };

//     fetchCourses();
//   }, [studentData, user?._id]);

//   // Handle form input changes
//   const handleChange = async (field: string, value: any) => {
//     setFormData(prev => ({ ...prev, [field]: value }));

//     if (field === "course_id") {
//       const selected = courses.find(c => c.course_id === value);
//       if (selected) {
//         setFormData(prev => ({
//           ...prev,
//           course_name: selected.course?.course_name || "Unknown",
//           faculty_id: selected.faculty_id,
//           faculty_name: selected.faculty_name || "Unknown",
//         }));
//       }
//     }
//   };

//   // Submit marks
//   const handleSubmit = async () => {
//     if (!formData.student_id) {
//       toast.error("Student ID is missing. Cannot submit marks.");
//       return;
//     }

//     if (!formData.mark_type) {
//       toast.error("Please select a mark type");
//       return;
//     }

//     const payload: any = {
//       student_id: formData.student_id,
//       batch_id: formData.batch_id,
//       semester: Number(formData.semester),
//       course_id: formData.course_id || null,
//       faculty_id: formData.faculty_id || null,
//       mark_type: formData.mark_type,
//       first_internal_mark: null,
//       second_internal: null,
//       assignment1_mark: null,
//       assignment2_mark: null,
//       class_performance: null,
//     };

//     switch (formData.mark_type) {
//       case "first_internal":
//         payload.first_internal_mark = Number(formData.first_internal_mark ?? 0);
//         break;
//       case "second_internal":
//         payload.second_internal = Number(formData.second_internal ?? 0);
//         break;
//       case "assignment1":
//         payload.assignment1_mark = Number(formData.assignment1_mark ?? 0);
//         break;
//       case "assignment2":
//         payload.assignment2_mark = Number(formData.assignment2_mark ?? 0);
//         break;
//       case "class_performance":
//         payload.class_performance = Number(formData.class_performance ?? 0);
//         break;
//     }

//     try {
//       const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/addmarks/create/`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(payload),
//       });

//       if (!response.ok) {
//         const errorData = await response.json();
//         throw new Error(errorData?.detail || "Failed to add marks");
//       }

//       const data = await response.json();
//       toast.success("Marks added successfully!");
//       onSuccess?.();
//       onClose();
//     } catch (err: any) {
//       console.error("Error submitting marks:", err?.message || err);
//       toast.error(err?.message || "Failed to add marks");
//     }
//   };

//   // Render the correct input field for mark type
//   const renderMarkInput = () => {
//     switch (formData.mark_type) {
//       case "first_internal":
//         return <Input label="First Internal" type="number" value={formData.first_internal_mark || ""} onChange={e => handleChange("first_internal_mark", parseFloat(e.target.value))} />;
//       case "second_internal":
//         return <Input label="Second Internal" type="number" value={formData.second_internal || ""} onChange={e => handleChange("second_internal", parseFloat(e.target.value))} />;
//       case "assignment1":
//         return <Input label="Assignment 1" type="number" value={formData.assignment1_mark || ""} onChange={e => handleChange("assignment1_mark", parseFloat(e.target.value))} />;
//       case "assignment2":
//         return <Input label="Assignment 2" type="number" value={formData.assignment2_mark || ""} onChange={e => handleChange("assignment2_mark", parseFloat(e.target.value))} />;
//       case "class_performance":
//         return <Input label="Class Performance" type="number" value={formData.class_performance || ""} onChange={e => handleChange("class_performance", parseFloat(e.target.value))} />;
//       default:
//         return null;
//     }
//   };

//   return (
//     <>
//       <ToastContainer position="top-right" />
//       <Modal isOpen={isOpen} onClose={onClose} size="lg" backdrop="blur">
//         <ModalContent>
//           <ModalHeader className="text-xl font-bold flex items-center gap-2">
//             <FaPlus /> Add Marks
//           </ModalHeader>
//           <ModalBody className="grid grid-cols-2 gap-3">
//             <Input label="Student" value={studentData?.full_name || `${studentData?.first_name || ""} ${studentData?.last_name || ""}`.trim() || "N/A"} disabled />
//             <Input label="Batch" value={studentData?.batch?.batch_name || studentData?.batch_name || "N/A"} disabled />

//             <Select label="Course" placeholder="Select course" selectedKeys={[formData.course_id]} onChange={(e) => handleChange("course_id", e.target.value)}>
//               {courses.map(c => <SelectItem key={c.course_id} value={c.course_id}>{c.course?.course_name || "Unknown"}</SelectItem>)}
//             </Select>

//             {/* <Input label="Faculty ID" value={formData.faculty_id || "N/A"} disabled />
//             <Input label="Faculty Name" value={formData.faculty_name || "Loading..."} disabled /> */}

//             <Input label="Semester" type="number" min={1} value={formData.semester} onChange={(e) => handleChange("semester", parseInt(e.target.value))} />

//             <Select label="Mark Type" placeholder="Select mark type" selectedKeys={[formData.mark_type]} onChange={(e) => handleChange("mark_type", e.target.value)}>
//               {markTypes.map(type => <SelectItem key={type.key}>{type.label}</SelectItem>)}
//             </Select>

//             {renderMarkInput()}
//           </ModalBody>
//           <ModalFooter>
//             <Button flat color="danger" onClick={onClose}>Cancel</Button>
//             <Button color="primary" onClick={handleSubmit}>Submit</Button>
//           </ModalFooter>
//         </ModalContent>
//       </Modal>
//     </>
//   );
// }





//  TODAY CORRECTION   18 AUG




"use client";

import React, { useState, useEffect } from "react";
import { Modal, ModalContent, ModalHeader, ModalBody, ModalFooter } from "@heroui/react";
import { Input, Select, SelectItem, Button } from "@heroui/react";
import { FaPlus } from "react-icons/fa6";
import { getCourseAssignedForFaculty } from "@/services/api/Course";
import { useUser } from "@/hooks/useUser";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Mark types
const markTypes = [
  { key: "first_internal", label: "First Internal" },
  { key: "second_internal", label: "Second Internal" },
  { key: "assignment1", label: "Assignment 1" },
  { key: "assignment2", label: "Assignment 2" },
  { key: "class_performance", label: "Class Performance" },
];

interface AddMarksModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
  studentData?: any;
}

export default function AddMarksModal({ isOpen, onClose, onSuccess, studentData }: AddMarksModalProps) {
  const user: any = useUser();

  const [formData, setFormData] = useState({
    student_id: "",
    batch_id: "",
    semester: 1,
    course_id: "",
    course_name: "",
    faculty_id: "",
    faculty_name: "",
    mark_type: "",
    first_internal_mark: undefined as number | undefined,
    second_internal: undefined as number | undefined,
    assignment1_mark: undefined as number | undefined,
    assignment2_mark: undefined as number | undefined,
    class_performance: undefined as number | undefined,
  });

  const [courses, setCourses] = useState<any[]>([]);

  // Initialize student data and fetch courses
  useEffect(() => {
    if (!studentData || !user?._id) return;

    const fetchCourses = async () => {
      try {
        const assignedCourses = await getCourseAssignedForFaculty(user._id);

        if (assignedCourses.length > 0) {
          setCourses(assignedCourses);
          const firstCourse = assignedCourses[0];

          setFormData(prev => ({
            ...prev,
            student_id: studentData.id || studentData._id,
            batch_id: studentData.batch?.id || studentData.batch_id,
            course_id: firstCourse.course_id,
            course_name: firstCourse.course?.course_name || "Unknown",
            faculty_id: firstCourse.faculty_id,
            faculty_name: firstCourse.faculty_name || "Unknown",
          }));
        } else {
          setCourses([]);
          setFormData(prev => ({
            ...prev,
            student_id: studentData.id || studentData._id,
            batch_id: studentData.batch?.id || studentData.batch_id,
            course_id: "",
            course_name: "Not assigned",
            faculty_id: "",
            faculty_name: "Not assigned",
          }));
        }
      } catch (err) {
        console.error("Error fetching courses:", err);
        toast.error("Failed to fetch assigned courses");
      }
    };

    fetchCourses();
  }, [studentData, user?._id]);

  // Handle form input changes
  const handleChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));

    if (field === "course_id") {
      const selected = courses.find(c => c.course_id === value);
      if (selected) {
        setFormData(prev => ({
          ...prev,
          course_name: selected.course?.course_name || "Unknown",
          faculty_id: selected.faculty_id,
          faculty_name: selected.faculty_name || "Unknown",
        }));
      }
    }
  };

  // Submit marks
  const handleSubmit = async () => {
    if (!formData.student_id) {
      toast.error("Student ID is missing. Cannot submit marks.");
      return;
    }

    if (!formData.mark_type) {
      toast.error("Please select a mark type");
      return;
    }

    const payload: any = {
      student_id: formData.student_id,
      batch_id: formData.batch_id,
      semester: Number(formData.semester),
      course_id: formData.course_id || null,
      faculty_id: formData.faculty_id || null,
      mark_type: formData.mark_type,
      first_internal_mark: null,
      second_internal: null,
      assignment1_mark: null,
      assignment2_mark: null,
      class_performance: null,
    };

    // ✅ Assign only the relevant mark
    switch (formData.mark_type) {
      case "first_internal":
        payload.first_internal_mark = Number(formData.first_internal_mark ?? 0);
        break;
      case "second_internal":
        payload.second_internal = Number(formData.second_internal ?? 0);
        break;
      case "assignment1":
        payload.assignment1_mark = Number(formData.assignment1_mark ?? 0);
        break;
      case "assignment2":
        payload.assignment2_mark = Number(formData.assignment2_mark ?? 0);
        break;
      case "class_performance":
        payload.class_performance = Number(formData.class_performance ?? 0);
        break;
    }

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/addmarks/create/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData?.detail || "Failed to add marks");
      }

      await response.json();
      toast.success("Marks added successfully!");
      onSuccess?.();
      onClose();
    } catch (err: any) {
      console.error("Error submitting marks:", err?.message || err);
      toast.error(err?.message || "Failed to add marks");
    }
  };

  // Render the correct input field for mark type
  const renderMarkInput = () => {
    switch (formData.mark_type) {
      case "first_internal":
        return (
          <Input
            label="First Internal"
            type="number"
            value={formData.first_internal_mark?.toString() || ""}
            onChange={e => handleChange("first_internal_mark", parseFloat(e.target.value))}
          />
        );
      case "second_internal":
        return (
          <Input
            label="Second Internal"
            type="number"
            value={formData.second_internal?.toString() || ""}
            onChange={e => handleChange("second_internal", parseFloat(e.target.value))}
          />
        );
      case "assignment1":
        return (
          <Input
            label="Assignment 1"
            type="number"
            value={formData.assignment1_mark?.toString() || ""}
            onChange={e => handleChange("assignment1_mark", parseFloat(e.target.value))}
          />
        );
      case "assignment2":
        return (
          <Input
            label="Assignment 2"
            type="number"
            value={formData.assignment2_mark?.toString() || ""}
            onChange={e => handleChange("assignment2_mark", parseFloat(e.target.value))}
          />
        );
      case "class_performance":
        return (
          <Input
            label="Class Performance"
            type="number"
            value={formData.class_performance?.toString() || ""}
            onChange={e => handleChange("class_performance", parseFloat(e.target.value))}
          />
        );
      default:
        return null;
    }
  };

  return (
    <>
      <ToastContainer position="top-right" />
      <Modal isOpen={isOpen} onClose={onClose} size="lg" backdrop="blur">
        <ModalContent>
          <ModalHeader className="text-xl font-bold flex items-center gap-2">
            <FaPlus /> Add Marks
          </ModalHeader>
          <ModalBody className="grid grid-cols-2 gap-3">
            <Input
              label="Student"
              value={studentData?.full_name || `${studentData?.first_name || ""} ${studentData?.last_name || ""}`.trim() || "N/A"}
              disabled
            />
            <Input
              label="Batch"
              value={studentData?.batch?.batch_name || studentData?.batch_name || "N/A"}
              disabled
            />

            <Select
              label="Course"
              placeholder="Select course"
              selectedKeys={new Set([formData.course_id])}
              onChange={(e) => handleChange("course_id", e.target.value)}
            >
              {courses.map(c => (
                <SelectItem key={c.course_id} value={c.course_id}>
                  {c.course?.course_name || "Unknown"}
                </SelectItem>
              ))}
            </Select>

            <Input
              label="Semester"
              type="number"
              min={1}
              value={formData.semester.toString()}
              onChange={(e) => handleChange("semester", parseInt(e.target.value))}
            />

            <Select
              label="Mark Type"
              placeholder="Select mark type"
              selectedKeys={new Set([formData.mark_type])}
              onChange={(e) => handleChange("mark_type", e.target.value)}
            >
              {markTypes.map(type => (
                <SelectItem key={type.key} value={type.key}>
                  {type.label}
                </SelectItem>
              ))}
            </Select>

            {renderMarkInput()}
          </ModalBody>
          <ModalFooter>
            <Button flat color="danger" onClick={onClose}>
              Cancel
            </Button>
            <Button color="primary" onClick={handleSubmit}>
              Submit
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </>
  );
}










