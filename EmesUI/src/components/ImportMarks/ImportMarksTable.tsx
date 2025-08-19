"use client";

import { useEffect, useState } from "react";
import { getMarks, getTotalMarks, uploadMarks } from "@/services/api/ImportMarks"; // include uploadMarks
import { getCourseAssignedForFaculty } from "@/services/api/Course";
import { getBatches } from "@/services/api/Batch";
import { Course, Batch, AssignCourse, Mark } from "@/interfaces/Interfaces";
import { ArrowUpTrayIcon } from "@heroicons/react/24/outline";
import { Button, useDisclosure, Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, Input } from "@heroui/react";
import { useUser } from "@/hooks/useUser";
import { getFullName } from "@/utilities/utils";
import ImportMarksModal from "./ImportMarkModel";

const markTypes = [
  { key: "first_internal", value: "First Internal" },
  { key: "second_internal", value: "Second Internal" },
  { key: "assignment_1", value: "Assignment 1" },
  { key: "assignment_2", value: "Assignment 2" },
  { key: "class_performance", value: "Class Performance" },
  { key: "total_internal_mark", value: "Total Marks" },
];

export default function MarksTable() {
  const [marks, setMarks] = useState<Mark[]>([]);
  const [loading, setLoading] = useState(false);
  const [courseAssignments, setCourseAssignments] = useState<AssignCourse[]>([]);
  const [batches, setBatches] = useState<Batch[]>([]);
  const [selectedCourse, setSelectedCourse] = useState<string>("");
  const [semester, setSemester] = useState<string>("");
  const [selectedMarkType, setSelectedMarkType] = useState<string>("first_internal");
  const [selectedBatch, setSelectedBatch] = useState<string>("");
  const [showTotalMarks, setShowTotalMarks] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null); // <-- File state

  const { isOpen, onOpen, onOpenChange, onClose } = useDisclosure();
  const user = useUser();

  const fetchCourses = async () => {
    try {
      const data = await getCourseAssignedForFaculty(user?._id);
      setCourseAssignments(data);
    } catch (err) {
      console.error("Failed to load courses:", err);
    }
  };

  const fetchBatches = async () => {
    try {
      const data = await getBatches();
      setBatches(data);
    } catch (err) {
      console.error("Failed to load batches:", err);
    }
  };

  const fetchMarks = async () => {
    if (!selectedCourse || !semester || !selectedBatch) return;
    setLoading(true);
    try {
      const data = await getMarks(selectedCourse, Number(semester));
      setMarks(data);
    } catch (error) {
      console.error("Error loading marks:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleGetTotalMarks = async () => {
    if (!selectedCourse || !semester) return;
    setLoading(true);
    try {
      const data = await getTotalMarks(selectedCourse, Number(semester));
      setMarks(data);
      setShowTotalMarks(true);
    } catch (error) {
      console.error("Error fetching total marks:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitted(true);
    await fetchMarks();
  };

  

  useEffect(() => {
    if (user && user._id) {
      fetchCourses();
      fetchBatches();
    }
  }, [user]);

  const onPressImport = () => {
    if ( !selectedCourse || !selectedBatch || !semester || !selectedMarkType) {
      alert("Please fill all fields and select a file.");
      return;
    }
    onOpen();
  }

  return (
    <div className="p-6 bg-white rounded shadow-md max-w-4xl mx-auto">
      <h2 className="text-2xl font-semibold mb-6 text-gray-800">View Student Marks</h2>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6">
        <div>
          <label className="block mb-1 font-medium text-gray-700">Course</label>
          <select
            value={selectedCourse}
            required
            onChange={(e) => setSelectedCourse(e.target.value)}
            className="w-full border border-gray-300 px-3 py-2 rounded focus:outline-none focus:ring focus:ring-blue-300"
          >
            <option value="">Select course</option>
            {courseAssignments.map((assignment) => (
              <option key={assignment.course_id} value={assignment.course_id}>
                {assignment.course?.course_name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block mb-1 font-medium text-gray-700">Semester</label>
          <Input variant="bordered" isRequired onChange={(e) => setSemester(e.target.value)} type="number" name="semester" placeholder="Semester" />
        </div>

        <div>
          <label className="block mb-1 font-medium text-gray-700">Batch</label>
          <select
            value={selectedBatch}
            required
            onChange={(e) => setSelectedBatch(e.target.value)}
            className="w-full border border-gray-300 px-3 py-2 rounded focus:outline-none focus:ring focus:ring-blue-300"
          >
            <option value="">Select batch</option>
            {batches.map((batch) => (
              <option key={batch._id} value={batch._id}>
                {batch.batch_name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block mb-1 font-medium text-gray-700">Mark Type</label>
          <select
            value={selectedMarkType}
            required
            onChange={(e) => setSelectedMarkType(e.target.value)}
            className="w-full border border-gray-300 px-3 py-2 rounded focus:outline-none focus:ring focus:ring-blue-300"
          >
            {markTypes.map((type) => (
              <option key={type.key} value={type.key}>
                {type.value}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex justify-between items-center mb-4">
        <Button onPress={onPressImport} className="flex items-center bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600">
          <ArrowUpTrayIcon className="w-5 h-5 mr-2" />
          Import
        </Button>

        <Button onPress={handleSubmit} className="bg-green-500 text-white py-2 px-4 rounded hover:bg-green-600">
          Submit
        </Button>

        <Button onPress={handleGetTotalMarks} className="bg-purple-500 text-white py-2 px-4 rounded hover:bg-purple-600">
          Total Marks
        </Button>
      </div>


      <ImportMarksModal isOpen={isOpen} onClose={onClose} markType={selectedMarkType} selectedBatch={selectedBatch} selectedCourse={selectedCourse} semester={Number(semester)} />


      {loading ? (
        <div className="text-center text-blue-600 font-medium">Loading marks...</div>
      ) : (
        <div className="overflow-x-auto">
          {isSubmitted && (
            <table className="min-w-full border border-gray-300 rounded-lg overflow-hidden">
              <thead className="bg-gray-100 text-gray-700 text-left">
                <tr>
                  <th className="p-3 border">Student</th>
                  {markTypes.map((type) => (
                    <th key={type.key} className="p-3 border capitalize">{type.value}</th>
                  ))}
                  {/* {showTotalMarks && <th className="p-3 border">Total Marks</th>} */}
                </tr>
              </thead>
              <tbody>
                {marks.map((mark) => (
                  <tr key={mark.student_id} className="border-t hover:bg-gray-50">
                    <td className="p-3 border">{getFullName(mark.student?.first_name || "", mark.student?.middle_name || "", mark.student?.last_name || "")}</td>
                    <td className="p-3 border">{mark.first_internal ?? "-"}</td>
                    <td className="p-3 border">{mark.second_internal ?? "-"}</td>
                    <td className="p-3 border">{mark.assignment_1 ?? "-"}</td>
                    <td className="p-3 border">{mark.assignment_2 ?? "-"}</td>
                    <td className="p-3 border">{mark.class_performance ?? "-"}</td>
                    {showTotalMarks && <td className="p-3 border">{mark.total_internal_mark ?? "-"}</td>}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
}



