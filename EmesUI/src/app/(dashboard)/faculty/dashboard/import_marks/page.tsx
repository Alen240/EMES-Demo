// // pages/marks.tsx
// import MarksTable from "@/components/ImportMarks/ImportMarksTable";

// export default function MarksPage() {
//   const courseId = "COURSE123";
//   const semester = 1;

//   return (
//     <div>
//       <h1 className="text-2xl font-bold mb-4">Student Marks</h1>
//       <MarksTable courseId={courseId} semester={semester} />
//     </div>
//   );
// }

// pages/marks.tsx
import MarksTable from "@/components/ImportMarks/ImportMarksTable";

export default function MarksPage() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6 text-center">Student Marks</h1>
      <MarksTable />
    </div>
  );
}
