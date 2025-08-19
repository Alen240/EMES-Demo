'use client'
import { Question } from '@/interfaces/Interfaces'
import { Button, Form, Input, Modal, ModalBody, ModalContent, ModalHeader } from '@heroui/react'
import React, { useEffect, useState } from 'react'
import Loader from '../Loader/Loader'
import { toast } from 'react-toastify'
import { updateQuestion } from '@/services/api/Question'

interface EditQuestionModalProps {
    isOpen: boolean
    onOpenChange: () => void
    questionData: Question
}

const EditQuestionModal: React.FC<EditQuestionModalProps> = ({ isOpen, onOpenChange, questionData }) => {
    const [question, setQuestion] = useState<Question>(questionData)
    const [isLoading, setIsLoading] = useState<boolean>(false)

    useEffect(() => {
        setQuestion(questionData)
    }, [questionData])

    const handleReset = () => {
        // Reset logic if necessary
    }

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>, onClose: any) => {
        e.preventDefault()
        setIsLoading(true)

        const question_data: Question = {
            question_text: question.question_text,
            marks: question.marks,
            module: question.module,
            type: question.type,
            // status: question.status,
        }

        try {
            const response = await updateQuestion(question._id, question_data)
            if (response) {
                toast.success(response, {
                    autoClose: 2000,
                    position: 'top-right',
                })
                handleReset()
            }
        } catch (error: any) {
            toast.error(error.message, {
                autoClose: 2000,
                position: 'top-right',
            })
        } finally {
            setIsLoading(false)
            onClose()
        }
    }

    return (
        <Modal isOpen={isOpen} placement="top-center" onOpenChange={onOpenChange} size="md" scrollBehavior="inside">
            <ModalContent>
                {(onClose) => (
                    <>
                        <ModalHeader>Edit Question</ModalHeader>
                        <ModalBody>
                            <Form validationBehavior="native" onReset={handleReset} onSubmit={(e) => handleSubmit(e, onClose)}>
                                <div className="flex flex-col gap-5 w-full">
                                    <Input
                                        label="Question Text"
                                        variant="bordered"
                                        type="text"
                                        name="question_text"
                                        value={question.question_text}
                                        onChange={(e) => setQuestion({ ...question, question_text: e.target.value })}
                                    />
                                    <Input
                                        label="Marks"
                                        variant="bordered"
                                        type="number"
                                        name="marks"
                                        // value={question.marks}
                                        onChange={(e) => setQuestion({ ...question, marks: parseInt(e.target.value) })}
                                    />
                                    <Input
                                        label="Module"
                                        variant="bordered"
                                        type="text"
                                        name="module"
                                        value={question.module}
                                        onChange={(e) => setQuestion({ ...question, module: e.target.value })}
                                    />
                                    <Input
                                        label="Question Type"
                                        variant="bordered"
                                        type="text"
                                        name="type"
                                        value={question.type}
                                        onChange={(e) => setQuestion({ ...question, type: e.target.value })}
                                    />
                                    <Input
                                        label="Status"
                                        variant="bordered"
                                        type="text"
                                        name="status"
                                        // value={question.status}
                                        // onChange={(e) => setQuestion({ ...question, status: e.target.value })}
                                    />
                                    <div className="flex w-full justify-end gap-3 p-2">
                                        <Button color="danger" variant="light" type="reset">
                                            Reset
                                        </Button>
                                        <Button color="primary" type="submit">
                                            Submit
                                        </Button>
                                    </div>
                                </div>
                            </Form>
                        </ModalBody>
                        {isLoading && (
                            <div className="absolute w-full h-full bg-white bg-opacity-50 flex justify-center items-center">
                                <Loader />
                            </div>
                        )}
                    </>
                )}
            </ModalContent>
        </Modal>
    )
}

export default EditQuestionModal
