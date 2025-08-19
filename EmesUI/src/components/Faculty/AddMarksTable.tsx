



//today Correc 18 AUG



// 'use client';

// import { Button, Tooltip, useDisclosure } from '@heroui/react';
// import { AgGridReact } from 'ag-grid-react';
// import { AllCommunityModule, ColDef, ModuleRegistry } from 'ag-grid-community';
// import React, { useEffect, useMemo, useState } from 'react';
// import { AddMarks, Student, Course, Batch } from '@/interfaces/Interfaces';
// import { getStudents } from '@/services/api/Student';
// import { getCourses } from '@/services/api/Course';
// import { getBatches } from '@/services/api/Batch';
// import EditMarksModal from './EditMarksmodel';
// import { toast } from 'react-toastify';

// ModuleRegistry.registerModules([AllCommunityModule]);

// interface AddMarksTableProps {
//   data: AddMarks[];
//   assignedCourseIds: string[] | undefined;
//   onUpdate: () => void;
// }

// const AddMarksTable: React.FC<AddMarksTableProps> = ({ data, assignedCourseIds, onUpdate }) => {
//   const [selectedMark, setSelectedMark] = useState<AddMarks | null>(null);
//   const { isOpen, onOpen, onClose } = useDisclosure();
//   const [rowData, setRowData] = useState<any[]>([]);
//   const [students, setStudents] = useState<Record<string, Student>>({});
//   const [courses, setCourses] = useState<Record<string, Course>>({});
//   const [batches, setBatches] = useState<Record<string, Batch>>({});

//   // Fetch students, courses, batches
//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const [studentList, courseList, batchList] = await Promise.all([
//           getStudents(),
//           getCourses(),
//           getBatches(),
//         ]);

//         setStudents(Object.fromEntries(studentList.map(s => [String(s._id), s])));
//         setCourses(Object.fromEntries(courseList.map(c => [String(c._id), c])));
//         setBatches(Object.fromEntries(batchList.map(b => [String(b._id), b])));
//       } catch (err: any) {
//         console.error(err);
//         toast.error('Failed to fetch students, courses, or batches.');
//       }
//     };
//     fetchData();
//   }, []);

//   // Normalize & filter marks
//   useEffect(() => {
//     if (!assignedCourseIds || assignedCourseIds.length === 0 || !data || data.length === 0) {
//       setRowData([]);
//       return;
//     }

//     const normalized = data
//       .filter(mark => assignedCourseIds.includes(String(mark.course_id)))
//       .map(mark => {
//         const s = students[String(mark.student_id)];
//         const studentName = s ? [s.first_name, s.middle_name, s.last_name].filter(Boolean).join(' ') : 'Unknown';
//         const courseName = courses[String(mark.course_id)]?.course_name || 'Unknown';
//         const batchName = batches[String(mark.batch_id)]?.batch_name || 'Unknown';

//         return {
//           ...mark,
//           studentName,
//           courseName,
//           batchName,
//           first_internal: mark.first_internal_mark ?? null,     
//           second_internal: mark.second_internal ?? null,
//           assignment1: mark.assignment1_mark ?? null,           
//           assignment2: mark.assignment2_mark ?? null,           
//           class_performance: mark.class_performance ?? null,
//         };
//       });

//     setRowData(normalized);
//   }, [data, students, courses, batches, assignedCourseIds]);

//   const handleEditMarks = (markData: AddMarks) => {
//     setSelectedMark(markData);
//     onOpen();
//   };

//   const editMarksButton = (props: any) => (
//     <Tooltip content="Edit Marks" showArrow color="primary">
//       <Button variant="solid" size="sm" color="primary" onPress={() => handleEditMarks(props.data)}>
//         Edit
//       </Button>
//     </Tooltip>
//   );

//   const dashIfEmpty = useMemo(
//     () => ({
//       valueFormatter: ({ value }: any) => (value === null || value === undefined ? '-' : value),
//     }),
//     []
//   );

//   const [columnDefs] = useState<ColDef[]>([
//     { field: 'studentName', headerName: 'Student Name', sort: 'asc' },
//     { field: 'batchName', headerName: 'Batch', filter: true },
//     { field: 'courseName', headerName: 'Course', filter: true },
//     { field: 'semester', headerName: 'Semester', filter: true },
//     { field: 'first_internal', headerName: 'First Internal', ...dashIfEmpty },
//     { field: 'second_internal', headerName: 'Second Internal', ...dashIfEmpty },
//     { field: 'assignment1', headerName: 'Assignment 1', ...dashIfEmpty },
//     { field: 'assignment2', headerName: 'Assignment 2', ...dashIfEmpty },
//     { field: 'class_performance', headerName: 'Class Performance', ...dashIfEmpty },
//     { field: 'edit_marks', headerName: 'Edit', cellRenderer: editMarksButton },
//   ]);

//   const defaultColDef = useMemo<ColDef>(
//     () => ({
//       resizable: true,
//       sortable: true,
//       filter: true,
//       flex: 1,
//     }),
//     []
//   );

//   return (
//     <div className="ag-theme-alpine flex flex-col gap-3" style={{ width: '100%' }}>
//       <AgGridReact
//         rowData={rowData}
//         columnDefs={columnDefs}
//         defaultColDef={defaultColDef}
//         domLayout="autoHeight"
//         pagination
//         paginationPageSize={20}
//         suppressNoRowsOverlay={false}
//         overlayNoRowsTemplate='<span style="padding:10px; color: gray; font-size:14px;">No marks to display</span>'
//       />

//       {selectedMark && (
//         <EditMarksModal
//           isOpen={isOpen}
//           markData={selectedMark}
//           onClose={onClose}
//           onSuccess={() => {
//             toast.success('Marks updated successfully!');
//             onClose();
//             onUpdate();
//           }}
//         />
//       )}
//     </div>
//   );
// };

// export default AddMarksTable;





// 19 AUG



// 'use client';

// import { Button, Tooltip, useDisclosure } from '@heroui/react';
// import { AgGridReact } from 'ag-grid-react';
// import { AllCommunityModule, ColDef, ModuleRegistry } from 'ag-grid-community';
// import React, { useEffect, useMemo, useState } from 'react';
// import { AddMarks, Student, Course, Batch } from '@/interfaces/Interfaces';
// import { getStudents } from '@/services/api/Student';
// import { getCourses } from '@/services/api/Course';
// import { getBatches } from '@/services/api/Batch';
// import EditMarksModal from './EditMarksmodel';
// import { toast } from 'react-toastify';

// ModuleRegistry.registerModules([AllCommunityModule]);

// interface AddMarksTableProps {
//   data: AddMarks[];
//   assignedCourseIds: string[] | undefined;
//   onUpdate: () => void;
// }

// const AddMarksTable: React.FC<AddMarksTableProps> = ({ data, assignedCourseIds, onUpdate }) => {
//   const [selectedMark, setSelectedMark] = useState<AddMarks | null>(null);
//   const { isOpen, onOpen, onClose } = useDisclosure();
//   const [rowData, setRowData] = useState<any[]>([]);
//   const [students, setStudents] = useState<Record<string, Student>>({});
//   const [courses, setCourses] = useState<Record<string, Course>>({});
//   const [batches, setBatches] = useState<Record<string, Batch>>({});

//   // Fetch students, courses, batches
//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const [studentList, courseList, batchList] = await Promise.all([
//           getStudents(),
//           getCourses(),
//           getBatches(),
//         ]);

//         setStudents(Object.fromEntries(studentList.map(s => [String(s._id), s])));
//         setCourses(Object.fromEntries(courseList.map(c => [String(c._id), c])));
//         setBatches(Object.fromEntries(batchList.map(b => [String(b._id), b])));
//       } catch (err: any) {
//         console.error(err);
//         toast.error('Failed to fetch students, courses, or batches.');
//       }
//     };
//     fetchData();
//   }, []);

//   // Normalize & filter marks
//   useEffect(() => {
//     if (!assignedCourseIds || assignedCourseIds.length === 0 || !data || data.length === 0) {
//       setRowData([]);
//       return;
//     }

//     const normalized = data
//       .filter(mark => assignedCourseIds.includes(String(mark.course_id)))
//       .map(mark => {
//         const s = students[String(mark.student_id)];
//         const studentName = s
//           ? [s.first_name, s.middle_name, s.last_name].filter(Boolean).join(' ')
//           : 'Unknown';
//         const courseName = courses[String(mark.course_id)]?.course_name || 'Unknown';
//         const batchName = batches[String(mark.batch_id)]?.batch_name || 'Unknown';

//         return {
//           ...mark,
//           studentName,
//           courseName,
//           batchName,
//           // ✅ handle both backend and frontend field names
//           first_internal: mark.first_internal_mark ?? mark.first_internal ?? null,
//           second_internal: mark.second_internal ?? null,
//           assignment1: mark.assignment1_mark ?? mark.assignment1 ?? null,
//           assignment2: mark.assignment2_mark ?? mark.assignment2 ?? null,
//           class_performance: mark.class_performance ?? null,
//         };
//       });

//     console.log("📌 Normalized rowData:", normalized);
//     setRowData(normalized);
//   }, [data, students, courses, batches, assignedCourseIds]);

//   const handleEditMarks = (markData: AddMarks) => {
//     setSelectedMark(markData);
//     onOpen();
//   };

//   const editMarksButton = (props: any) => (
//     <Tooltip content="Edit Marks" showArrow color="primary">
//       <Button
//         variant="solid"
//         size="sm"
//         color="primary"
//         onPress={() => handleEditMarks(props.data)}
//       >
//         Edit
//       </Button>
//     </Tooltip>
//   );

//   const dashIfEmpty = useMemo(
//     () => ({
//       valueFormatter: ({ value }: any) =>
//         value === null || value === undefined ? '-' : value,
//     }),
//     []
//   );

//   const [columnDefs] = useState<ColDef[]>([
//     { field: 'studentName', headerName: 'Student Name', sort: 'asc' },
//     { field: 'batchName', headerName: 'Batch', filter: true },
//     { field: 'courseName', headerName: 'Course', filter: true },
//     { field: 'semester', headerName: 'Semester', filter: true },
//     { field: 'first_internal', headerName: 'First Internal', ...dashIfEmpty },
//     { field: 'second_internal', headerName: 'Second Internal', ...dashIfEmpty },
//     { field: 'assignment1', headerName: 'Assignment 1', ...dashIfEmpty },
//     { field: 'assignment2', headerName: 'Assignment 2', ...dashIfEmpty },
//     { field: 'class_performance', headerName: 'Class Performance', ...dashIfEmpty },
//     { field: 'edit_marks', headerName: 'Edit', cellRenderer: editMarksButton },
//   ]);

//   const defaultColDef = useMemo<ColDef>(
//     () => ({
//       resizable: true,
//       sortable: true,
//       filter: true,
//       flex: 1,
//     }),
//     []
//   );

//   return (
//     <div className="ag-theme-alpine flex flex-col gap-3" style={{ width: '100%' }}>
//       <AgGridReact
//         rowData={rowData}
//         columnDefs={columnDefs}
//         defaultColDef={defaultColDef}
//         domLayout="autoHeight"
//         pagination
//         paginationPageSize={20}
//         suppressNoRowsOverlay={false}
//         overlayNoRowsTemplate='<span style="padding:10px; color: gray; font-size:14px;">No marks to display</span>'
//       />

//       {selectedMark && (
//         <EditMarksModal
//           isOpen={isOpen}
//           markData={selectedMark}
//           onClose={onClose}
//           onSuccess={() => {
//             toast.success('Marks updated successfully!');
//             onClose();
//             onUpdate();
//           }}
//         />
//       )}
//     </div>
//   );
// };

// export default AddMarksTable;

// above 19 is workin but edit problem 






//third trial 



'use client';

import { Button, Tooltip, useDisclosure, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader } from '@heroui/react';
import { AgGridReact } from 'ag-grid-react';
import { AllCommunityModule, ColDef, ModuleRegistry } from 'ag-grid-community';
import React, { useEffect, useMemo, useState } from 'react';
import { AddMarks, Student, Course, Batch } from '@/interfaces/Interfaces';
import { getStudents } from '@/services/api/Student';
import { getCourses } from '@/services/api/Course';
import { getBatches } from '@/services/api/Batch';
import EditMarksModal from './EditMarksmodel';
import { toast } from 'react-toastify';
import { deleteMarks } from '@/services/api/Marks';

ModuleRegistry.registerModules([AllCommunityModule]);

interface AddMarksTableProps {
  data: AddMarks[];
  assignedCourseIds: string[] | undefined;
  onUpdate: () => void;
}

const AddMarksTable: React.FC<AddMarksTableProps> = ({ data, assignedCourseIds, onUpdate }) => {
  const [selectedMark, setSelectedMark] = useState<any | null>(null);
  const { isOpen, onOpen, onClose } = useDisclosure();

  // delete modal
  const [deleteTarget, setDeleteTarget] = useState<any | null>(null);

  const [rowData, setRowData] = useState<any[]>([]);
  const [students, setStudents] = useState<Record<string, Student>>({});
  const [courses, setCourses] = useState<Record<string, Course>>({});
  const [batches, setBatches] = useState<Record<string, Batch>>({});

  // Fetch students, courses, batches
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [studentList, courseList, batchList] = await Promise.all([
          getStudents(),
          getCourses(),
          getBatches(),
        ]);

        setStudents(Object.fromEntries(studentList.map(s => [String(s._id), s])));
        setCourses(Object.fromEntries(courseList.map(c => [String(c._id), c])));
        setBatches(Object.fromEntries(batchList.map(b => [String(b._id), b])));
      } catch (err: any) {
        console.error(err);
        toast.error('Failed to fetch students, courses, or batches.');
      }
    };
    fetchData();
  }, []);

  // Normalize & filter marks
  useEffect(() => {
    if (!assignedCourseIds || assignedCourseIds.length === 0 || !data || data.length === 0) {
      setRowData([]);
      return;
    }

    const normalized = data
      .filter(mark => assignedCourseIds.includes(String(mark.course_id)))
      .map(mark => {
        const s = students[String(mark.student_id)];
        const studentName = s
          ? [s.first_name, s.middle_name, s.last_name].filter(Boolean).join(' ')
          : 'Unknown';
        const courseName = courses[String(mark.course_id)]?.course_name || 'Unknown';
        const batchName = batches[String(mark.batch_id)]?.batch_name || 'Unknown';

        return {
          ...mark,
          studentName,
          courseName,
          batchName,
          first_internal: mark.first_internal_mark ?? mark.first_internal ?? null,
          second_internal: mark.second_internal ?? null,
          assignment1: mark.assignment1_mark ?? mark.assignment1 ?? null,
          assignment2: mark.assignment2_mark ?? mark.assignment2 ?? null,
          class_performance: mark.class_performance ?? null,
        };
      });

    setRowData(normalized);
  }, [data, students, courses, batches, assignedCourseIds]);

  // When clicking edit
  const handleEditMarks = (markData: any) => {
    setSelectedMark({
      ...markData,
      studentName: markData.studentName,
      courseName: markData.courseName,
      batchName: markData.batchName,
      marks: {
        first_internal: markData.first_internal,
        second_internal: markData.second_internal,
        assignment1: markData.assignment1,
        assignment2: markData.assignment2,
        class_performance: markData.class_performance,
      },
    });
    onOpen();
  };

  // Open delete confirmation modal
  const handleDeleteClick = (markData: any) => {
    setDeleteTarget(markData);
  };

  // Confirm delete
  const confirmDelete = async () => {
    if (!deleteTarget) return;

    try {
      await deleteMarks(deleteTarget._id);
      toast.success('Marks deleted successfully!');
      onUpdate();
    } catch (error: any) {
      console.error(error);
      toast.error('Failed to delete marks.');
    } finally {
      setDeleteTarget(null);
    }
  };

  //  Edit button
  const editMarksButton = (props: any) => (
    <Tooltip content="Edit Marks" showArrow color="primary">
      <Button
        variant="solid"
        size="sm"
        color="primary"
        onPress={() => handleEditMarks(props.data)}
      >
        Edit
      </Button>
    </Tooltip>
  );

  //  Delete button
  const deleteMarksButton = (props: any) => (
    <Tooltip content="Delete Marks" showArrow color="danger">
      <Button
        variant="solid"
        size="sm"
        color="danger"
        onPress={() => handleDeleteClick(props.data)}
      >
        Delete
      </Button>
    </Tooltip>
  );

  const dashIfEmpty = useMemo(
    () => ({
      valueFormatter: ({ value }: any) =>
        value === null || value === undefined ? '-' : value,
    }),
    []
  );

  const [columnDefs] = useState<ColDef[]>([
    { field: 'studentName', headerName: 'Student Name', sort: 'asc' },
    { field: 'batchName', headerName: 'Batch', filter: true },
    { field: 'courseName', headerName: 'Course', filter: true },
    { field: 'semester', headerName: 'Semester', filter: true },
    { field: 'first_internal', headerName: 'First Internal', ...dashIfEmpty },
    { field: 'second_internal', headerName: 'Second Internal', ...dashIfEmpty },
    { field: 'assignment1', headerName: 'Assignment 1', ...dashIfEmpty },
    { field: 'assignment2', headerName: 'Assignment 2', ...dashIfEmpty },
    { field: 'class_performance', headerName: 'Class Performance', ...dashIfEmpty },
    { field: 'edit_marks', headerName: 'Edit', cellRenderer: editMarksButton },
    { field: 'delete_marks', headerName: 'Delete', cellRenderer: deleteMarksButton },
  ]);

  const defaultColDef = useMemo<ColDef>(
    () => ({
      resizable: true,
      sortable: true,
      filter: true,
      flex: 1,
    }),
    []
  );

  return (
    <div className="ag-theme-alpine flex flex-col gap-3" style={{ width: '100%' }}>
      <AgGridReact
        rowData={rowData}
        columnDefs={columnDefs}
        defaultColDef={defaultColDef}
        domLayout="autoHeight"
        pagination
        paginationPageSize={20}
        suppressNoRowsOverlay={false}
        overlayNoRowsTemplate='<span style="padding:10px; color: gray; font-size:14px;">No marks to display</span>'
      />

      {/* Edit Modal */}
      {selectedMark && (
        <EditMarksModal
          isOpen={isOpen}
          markData={selectedMark}
          onClose={onClose}
          onSuccess={() => {
            toast.success('Marks updated successfully!');
            onClose();
            onUpdate();
          }}
        />
      )}

      {/* ✅ Delete Confirmation Modal */}
      <Modal isOpen={!!deleteTarget} onOpenChange={() => setDeleteTarget(null)}>
        <ModalContent>
          <ModalHeader>Confirm Delete</ModalHeader>
          <ModalBody>
            Are you sure you want to delete marks for{' '}
            <b>{deleteTarget?.studentName}</b> in{' '}
            <b>{deleteTarget?.courseName}</b>?
          </ModalBody>
          <ModalFooter>
            <Button variant="flat" onPress={() => setDeleteTarget(null)}>
              Cancel
            </Button>
            <Button color="danger" onPress={confirmDelete}>
              Delete
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </div>
  );
};

export default AddMarksTable;
