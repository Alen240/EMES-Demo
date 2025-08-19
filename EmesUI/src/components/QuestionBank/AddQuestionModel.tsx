// import React from 'react'

// const QuestionBankModel = () => {
//   return (
//     <div></div>
//   )
// }

// export default QuestionBankModel

// 'use client'
// import { Button, Form, Input, Modal, ModalBody, ModalContent, ModalHeader, Textarea } from '@heroui/react'
// import React, { useState } from 'react'
// import { toast } from 'react-toastify'

// interface QuestionPaperModalProps {
//     isOpen: boolean;
//     onOpenChange: () => void;
//   }


// const QuestionPaperModal: React.FC<QuestionPaperModalProps> = ({ isOpen, onOpenChange }) => {

//   const [formData, setFormData] = useState({
//     semester: "1",  // Auto-filled
//     course: "Maths",  // Auto-filled
//     module: "",
//     marks: "",
//     question: "",
//   });

//   const handleChange = (e: any) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleSubmit = async (e: React.FormEvent<HTMLFormElement>, onClose: any) => {
//     e.preventDefault();

//     // Validate form data
//     if (!formData.module || !formData.marks || !formData.question) {
//       toast.error("All fields are required!", {
//         autoClose: 2000,
//         position: "top-right",
//       });
//       return;
//     }

//     // Simulating submission
//     console.log("Question Paper Submitted:", formData);
//     toast.success("Question Paper Submitted!", {
//       autoClose: 2000,
//       position: "top-right",
//     });

//     onClose();  // Close the modal after submission
//   }

//   return (
//     <Modal isOpen={isOpen} placement="top-center" onOpenChange={onOpenChange} size='xl' scrollBehavior='inside'>
//       <ModalContent>
//         {(onClose) => (
//           <>
//             <ModalHeader>Create Question Paper</ModalHeader>
//             <ModalBody>
//               <Form
//                 validationBehavior='native'
//                 onSubmit={(e) => handleSubmit(e, onClose)}
//               >
//                 <div className='flex flex-col gap-5 w-full'>
//                   {/* Semester (auto-filled) */}
//                   <Input
//                     label="Semester"
//                     variant="bordered"
//                     type='text'
//                     isRequired
//                     name='semester'
//                     value={formData.semester}
//                     disabled
//                   />

//                   {/* Course (auto-filled) */}
//                   <Input
//                     label="Course"
//                     variant="bordered"
//                     type='text'
//                     isRequired
//                     name='course'
//                     value={formData.course}
//                     disabled
//                   />

//                   {/* Module */}
//                   <Input
//                     label="Module"
//                     variant="bordered"
//                     type='text'
//                     isRequired
//                     name='module'
//                     value={formData.module}
//                     onChange={handleChange}
//                     placeholder="Enter the module name"
//                   />

//                   {/* Marks */}
//                   <Input
//                     label="Marks"
//                     variant="bordered"
//                     type='number'
//                     isRequired
//                     name='marks'
//                     value={formData.marks}
//                     onChange={handleChange}
//                     placeholder="Enter marks for the question"
//                   />

//                   {/* Question */}
//                   <Textarea
//                     label="Question"
//                     variant="bordered"
//                     isRequired
//                     name='question'
//                     value={formData.question}
//                     onChange={handleChange}
//                     placeholder="Type the question here"
//                     rows={4}
//                   />

//                   {/* Submit Button */}
//                   <div className='flex w-full justify-end gap-3 p-2'>
//                     <Button color="danger" variant='light' type='reset'>
//                       Reset
//                     </Button>
//                     <Button color="primary" type='submit'>
//                       Submit
//                     </Button>
//                   </div>
//                 </div>
//               </Form>
//             </ModalBody>
//           </>
//         )}
//       </ModalContent>
//     </Modal>
//   );
// }

// export default QuestionPaperModal;








'use client'
import { Button, Form, Input, Modal, ModalBody, ModalContent, ModalHeader, Textarea } from '@heroui/react'
import React, { useState } from 'react'
import { toast } from 'react-toastify'

interface QuestionPaperModalProps {
  isOpen: boolean;
  onOpenChange: () => void;
}

const QuestionPaperModal: React.FC<QuestionPaperModalProps> = ({ isOpen, onOpenChange }) => {
  const [formData, setFormData] = useState({
    semester: "1",  // Auto-filled
    course: "Maths",  // Auto-filled
    module: "",
    marks: "",
    questions: [""] as string[],  // Initialize as an array of empty strings for multiple questions
  });

  const handleChange = (e: any, index: number) => {
    const { name, value } = e.target;
    if (name === 'questions') {
      const updatedQuestions = [...formData.questions];
      updatedQuestions[index] = value;
      setFormData({
        ...formData,
        [name]: updatedQuestions
      });
    } else {
      setFormData({
        ...formData,
        [name]: value
      });
    }
  };

  const handleAddQuestion = () => {
    setFormData({
      ...formData,
      questions: [...formData.questions, ""]
    });
  };

  const handleRemoveQuestion = (index: number) => {
    const updatedQuestions = formData.questions.filter((_, i) => i !== index);
    setFormData({
      ...formData,
      questions: updatedQuestions
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>, onClose: any) => {
    e.preventDefault();

    // Validate form data
    if (!formData.module || !formData.marks || formData.questions.some(q => !q)) {
      toast.error("All fields are required!", {
        autoClose: 2000,
        position: "top-right",
      });
      return;
    }

    // Simulating submission
    console.log("Question Paper Submitted:", formData);
    toast.success("Question Paper Submitted!", {
      autoClose: 2000,
      position: "top-right",
    });

    onClose();  // Close the modal after submission
  };

  return (
    <Modal isOpen={isOpen} placement="top-center" onOpenChange={onOpenChange} size='xl' scrollBehavior='inside'>
      <ModalContent>
        {(onClose) => (
          <>
            <ModalHeader>Create Question Paper</ModalHeader>
            <ModalBody>
              <Form
                validationBehavior='native'
                onSubmit={(e) => handleSubmit(e, onClose)}
              >
                <div className='flex flex-col gap-5 w-full'>
                  {/* Semester (auto-filled) */}
                  <Input
                    label="Semester"
                    variant="bordered"
                    type='text'
                    isRequired
                    name='semester'
                    value={formData.semester}
                    disabled
                  />

                  {/* Course (auto-filled) */}
                  <Input
                    label="Course"
                    variant="bordered"
                    type='text'
                    isRequired
                    name='course'
                    value={formData.course}
                    disabled
                  />

                  {/* Module */}
                  <Input
                    label="Module"
                    variant="bordered"
                    type='text'
                    isRequired
                    name='module'
                    value={formData.module}

                    placeholder="Enter the module name"
                  />

                  {/* Marks */}
                  <Input
                    label="Marks"
                    variant="bordered"
                    type='number'
                    isRequired
                    name='marks'
                    value={formData.marks}

                    placeholder="Enter marks for the question"
                  />

                  {/* Questions */}
                  <div>
                    <label className="text-sm font-semibold">Questions</label>
                    {formData.questions.map((question, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <Textarea
                          label={`Question ${index + 1}`}
                          variant="bordered"
                          isRequired
                          name="questions"
                          value={question}
                          onChange={(e) => handleChange(e, index)}
                          placeholder={`Type question ${index + 1}`}
                          rows={3}
                        />
                        <Button
                          color="danger"
                          variant="light"
                          onClick={() => handleRemoveQuestion(index)}
                        >
                          Remove
                        </Button>
                      </div>
                    ))}
                    <Button
                      color="primary"
                      variant="light"
                      onClick={handleAddQuestion}
                    >
                      Add Question
                    </Button>
                  </div>

                  {/* Submit Button */}
                  <div className='flex w-full justify-end gap-3 p-2'>
                    <Button color="danger" variant='light' type='reset'>
                      Reset
                    </Button>
                    <Button color="primary" type='submit'>
                      Submit
                    </Button>
                  </div>
                </div>
              </Form>
            </ModalBody>
          </>
        )}
      </ModalContent>
    </Modal>
  );
}

export default QuestionPaperModal;
