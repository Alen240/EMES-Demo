// 'use client'
// import React, { useState } from 'react'
// import { Button } from '@heroui/react' // Assuming Button component is used here, replace with your actual component
// import QuestionPaperModal from '@/components/QuestionBank/AddQuestionModel'

// const AddQuestionButton: React.FC = () => {
//   // State to control the modal visibility
//   const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

//   // Function to toggle the modal visibility
//   const handleOpenChange = () => {
//     setIsModalOpen(!isModalOpen);
//   }

//   return (
//     <div>
//       {/* Button to open the modal */}
//       <Button onClick={handleOpenChange} variant="solid" color="primary">
//         Create Question Paper
//       </Button>

//       {/* Pass the isOpen and onOpenChange props to the modal */}
//       <QuestionPaperModal 
//         isOpen={isModalOpen} 
//         onOpenChange={handleOpenChange} 
//       />
//     </div>
//   )
// }

// export default AddQuestionButton;


'use client'
import React, { useState } from 'react'
import { Button } from '@heroui/react' // Assuming Button component is used here, replace with your actual component
import QuestionPaperModal from '@/components/QuestionBank/AddQuestionModel'

const AddQuestionButton: React.FC = () => {
  // State to control the modal visibility
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  // Function to toggle the modal visibility
  const handleOpenChange = () => {
    setIsModalOpen((prevState) => !prevState);
  }

  return (
    <div>
      {/* Button to open the modal */}
      <Button onClick={handleOpenChange} variant="solid" color="primary">
        Create Question Paper
      </Button>

      {/* Pass the isOpen and onOpenChange props to the modal */}
      <QuestionPaperModal 
        isOpen={isModalOpen} 
        onOpenChange={handleOpenChange} 
      />
    </div>
  );
}

export default AddQuestionButton;
