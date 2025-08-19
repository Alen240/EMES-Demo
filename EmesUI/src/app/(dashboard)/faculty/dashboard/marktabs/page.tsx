

// 19 AUG

'use client';

import React, { useEffect, useState } from 'react';
import AddMarksTable from '@/components/Faculty/AddMarksTable';
import Card from '@/components/Cards/page';
import { FaClipboardList } from 'react-icons/fa';
import { getMarksForFaculty } from '@/services/api/Marks';
import { getCourseAssignedForFaculty } from '@/services/api/Course';
import { AddMarks, Course } from '@/interfaces/Interfaces';
import { toast } from 'react-toastify';
import { useUser } from '@/hooks/useUser';

const AddMarksPage: React.FC = () => {
  const user: any = useUser(); // Logged-in faculty
  const [marks, setMarks] = useState<AddMarks[]>([]);
  const [assignedCourseIds, setAssignedCourseIds] = useState<string[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Ensure correct facultyId key
  const facultyId = user?.user_id || user?._id;  

  const fetchData = async () => {
    if (!facultyId) {
      console.warn("⚠️ Faculty ID is undefined. Cannot fetch marks.");
      toast.error("Faculty ID not provided. Cannot fetch marks.");
      setMarks([]);
      setAssignedCourseIds([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);

      // Fetch assigned courses
      console.log("📌 Fetching assigned courses for faculty:", facultyId);
      const assignedCourses: Course[] = await getCourseAssignedForFaculty(facultyId);

      if (!assignedCourses || assignedCourses.length === 0) {
        toast.info("No courses assigned to you yet.");
        setMarks([]);
        setAssignedCourseIds([]);
        return;
      }

      // Normalize course IDs properly (backend may send course_id or _id)
      const assignedIds = assignedCourses
        .map(c => String((c as any).course_id || (c as any)._id))
        .filter(Boolean);

      setAssignedCourseIds(assignedIds);
      console.log("📌 Assigned course IDs:", assignedIds);

      // Fetch marks for this faculty
      const marksResponse: AddMarks[] = await getMarksForFaculty(facultyId);

      // Ensure marks are filtered for assigned courses
      const filteredMarks = marksResponse.filter(
        (mark: AddMarks) => assignedIds.includes(String(mark.course_id))
      );

      setMarks(filteredMarks);

      if (filteredMarks.length === 0) {
        toast.info('No marks found for your assigned courses.');
      }

      console.log("📌 Marks fetched:", filteredMarks.length);
    } catch (err: any) {
      console.error("❌ Error fetching marks:", err);
      toast.error(err?.message || 'Failed to fetch marks.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!facultyId) return; // Wait until user is loaded
    fetchData();
  }, [facultyId]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-40">
        <p className="text-lg font-semibold">Loading marks...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex gap-3 items-center p-2">
        <h2 className="font-bold text-3xl">Student Marks</h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-5">
        <Card
          icon={<FaClipboardList className="h-6 w-6" />}
          title="Students Marks"
          value={marks.length}
        />
      </div>

      <AddMarksTable
        data={marks}
        assignedCourseIds={assignedCourseIds}
        onUpdate={fetchData}
      />
    </div>
  );
};

export default AddMarksPage;

