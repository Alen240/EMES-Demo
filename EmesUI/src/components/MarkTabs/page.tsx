// "use client"
// import { useState } from 'react';

import { createMarks } from "@/services/api/Marks";


// // Type definition for the marks data
// interface TabData {
//     studentName: string;
//     rollNo: string;
//     courseAssigned: string;
//     FirstInternalMark: string;
//     Assignment1Mark: string;
//     SecondInternal: string;
//     Assignment2: string;
//     ClassPerformance: string;
// }

// const MarkTabs = () => {
//     // State to track the active tab
//     const [activeTab, setActiveTab] = useState<'Sem1' | 'Sem2' | 'Sem3' | 'Sem4'>('Sem1');

//     // State to hold tab data
//     const [tabData, setTabData] = useState<Record<string, TabData>>({
//         Sem1: {
//             studentName: '',
//             rollNo: '',
//             courseAssigned: '',
//             FirstInternalMark: '',
//             Assignment1Mark: '',
//             SecondInternal: '',
//             Assignment2: '',
//             ClassPerformance: ''
//         },
//         Sem2: {
//             studentName: '',
//             rollNo: '',
//             courseAssigned: '',
//             FirstInternalMark: '',
//             Assignment1Mark: '',
//             SecondInternal: '',
//             Assignment2: '',
//             ClassPerformance: ''
//         },
//         Sem3: {
//             studentName: '',
//             rollNo: '',
//             courseAssigned: '',
//             FirstInternalMark: '',
//             Assignment1Mark: '',
//             SecondInternal: '',
//             Assignment2: '',
//             ClassPerformance: ''
//         },
//         Sem4: {
//             studentName: '',
//             rollNo: '',
//             courseAssigned: '',
//             FirstInternalMark: '',
//             Assignment1Mark: '',
//             SecondInternal: '',
//             Assignment2: '',
//             ClassPerformance: ''
//         }
//     });

//     // Function to handle changing tabs
//     const handleTabClick = (tab: 'Sem1' | 'Sem2' | 'Sem3' | 'Sem4') => {
//         setActiveTab(tab);
//     };

//     // Function to handle changes in the input fields
//     const handleInputChange = (
//         tab: 'Sem1' | 'Sem2' | 'Sem3' | 'Sem4',
//         field: keyof TabData,
//         value: string
//     ) => {
//         setTabData((prevTabData) => ({
//             ...prevTabData,
//             [tab]: {
//                 ...prevTabData[tab],
//                 [field]: value
//             }
//         }));
//     };

//     return (
//         <div className="container">
//             <div className="tabs">
//                 <button className={`tab-button ${activeTab === 'Sem1' ? 'active' : ''}`} onClick={() => handleTabClick('Sem1')}>Sem1</button>
//                 <button className={`tab-button ${activeTab === 'Sem2' ? 'active' : ''}`} onClick={() => handleTabClick('Sem2')}>Sem2</button>
//                 <button className={`tab-button ${activeTab === 'Sem3' ? 'active' : ''}`} onClick={() => handleTabClick('Sem3')}>Sem3</button>
//                 <button className={`tab-button ${activeTab === 'Sem4' ? 'active' : ''}`} onClick={() => handleTabClick('Sem4')}>Sem4</button>
//             </div>

//             <div className="tab-content">
//                 {/* Only display the form for the active tab */}
//                 {activeTab && (
//                     <div className="form">
//                         <h3>{activeTab} Marks</h3>


//                         {/* Course Assigned */}
//                         <div className="input-group">
//                             <label>Course.course_id</label>
//                             <input
//                                 type="text"
//                                 value={tabData[activeTab].courseAssigned}
//                                 onChange={(e) =>
//                                     handleInputChange(activeTab, 'courseAssigned', e.target.value)
//                                 }
//                             />
//                         </div>


//                         {/* Student Name */}
//                         <div className="input-group">
//                             <label>Student Name:</label>
//                             <input
//                                 type="text"
//                                 value={tabData[activeTab].studentName}
//                                 onChange={(e) =>
//                                     handleInputChange(activeTab, 'studentName', e.target.value)
//                                 }
//                             />
//                         </div>

//                         {/* Roll Number */}
//                         <div className="input-group">
//                             <label>Roll Number:</label>
//                             <input
//                                 type="text"
//                                 value={tabData[activeTab].rollNo}
//                                 onChange={(e) =>
//                                     handleInputChange(activeTab, 'rollNo', e.target.value)
//                                 }
//                             />
//                         </div>



//                         {/* Marks Inputs */}
//                         <div className="input-group">
//                             <label>First Internal Mark:</label>
//                             <input
//                                 type="number"
//                                 value={tabData[activeTab].FirstInternalMark}
//                                 onChange={(e) =>
//                                     handleInputChange(activeTab, 'FirstInternalMark', e.target.value)
//                                 }
//                             />
//                         </div>
//                         <div className="input-group">
//                             <label>Assignment 1 Mark:</label>
//                             <input
//                                 type="number"
//                                 value={tabData[activeTab].Assignment1Mark}
//                                 onChange={(e) =>
//                                     handleInputChange(activeTab, 'Assignment1Mark', e.target.value)
//                                 }
//                             />
//                         </div>
//                         <div className="input-group">
//                             <label>Second Internal:</label>
//                             <input
//                                 type="number"
//                                 value={tabData[activeTab].SecondInternal}
//                                 onChange={(e) =>
//                                     handleInputChange(activeTab, 'SecondInternal', e.target.value)
//                                 }
//                             />
//                         </div>
//                         <div className="input-group">
//                             <label>Assignment 2:</label>
//                             <input
//                                 type="number"
//                                 value={tabData[activeTab].Assignment2}
//                                 onChange={(e) =>
//                                     handleInputChange(activeTab, 'Assignment2', e.target.value)
//                                 }
//                             />
//                         </div>
//                         <div className="input-group">
//                             <label>Class Performance:</label>
//                             <input
//                                 type="number"
//                                 value={tabData[activeTab].ClassPerformance}
//                                 onChange={(e) =>
//                                     handleInputChange(activeTab, 'ClassPerformance', e.target.value)
//                                 }
//                             />
//                         </div>
//                     </div>
//                 )}
//             </div>

//             <style jsx>{`
//         .container {
//           max-width: 900px;
//           margin: 2rem auto;
//           padding: 1rem;
//           font-family: 'Arial', sans-serif;
//         }

//         .tabs {
//           display: flex;
//           justify-content: space-around;
//           margin-bottom: 2rem;
//         }

//         .tab-button {
//           flex: 1;
//           padding: 1rem;
//           background-color: #007bff;
//           border: 1px solid #007bff;
//           color: white;
//           cursor: pointer;
//           font-size: 1.2rem;
//           text-align: center;
//           transition: background-color 0.3s, color 0.3s;
//         }

//         .tab-button:hover {
//           background-color: #0056b3;
//         }

//         .tab-button.active {
//           background-color: #28a745;
//           color: white;
//         }

//         .tab-content {
//           display: flex;
//           flex-direction: column;
//           gap: 1.5rem;
//         }

//         .form {
//           display: flex;
//           flex-direction: column;
//           gap: 1.2rem;
//         }

//         .form h3 {
//           font-size: 1.8rem;
//           font-weight: 600;
//           margin-bottom: 1.5rem;
//           color: #333;
//         }

//         .input-group {
//           display: flex;
//           flex-direction: column;
//         }

//         .input-group label {
//           font-weight: bold;
//           font-size: 1.1rem;
//           margin-bottom: 0.5rem;
//         }

//         .input-group input {
//           padding: 0.8rem;
//           font-size: 1rem;
//           border: 1px solid #ccc;
//           border-radius: 5px;
//           outline: none;
//           transition: border-color 0.3s;
//         }

//         .input-group input:focus {
//           border-color: #007bff;
//         }

//         @media (max-width: 768px) {
//           .tabs {
//             flex-direction: column;
//           }

//           .tab-button {
//             font-size: 1rem;
//             padding: 1rem;
//             margin-bottom: 0.5rem;
//           }
//         }
//       `}</style>
//         </div>
//     );
// };

// export default MarkTabs;





