'use client'
import { Question } from '@/interfaces/Interfaces'
import { Button, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader } from '@heroui/react'
import React, { useEffect, useState } from 'react'
import Loader from '../Loader/Loader'
import { toast } from 'react-toastify'
import { deleteQuestion } from '@/services/api/Question'

interface DeleteQuestionPaperModalProps {
    isOpen: boolean
    onClose: () => void
    questionPaperData: Question
}

const DeleteQuestionPaperModal: React.FC<DeleteQuestionPaperModalProps> = ({ isOpen, onClose, questionPaperData }) => {

    const [questionPaper, setQuestionPaper] = useState<Question>(questionPaperData)
    const [isLoading, setIsLoading] = useState<boolean>(false)

    useEffect(() => {
        setQuestionPaper(questionPaperData)
    }, [questionPaperData])

    const handleDelete = async () => {
        setIsLoading(true)

        try {
            const response = await deleteQuestion(questionPaper.semester)
            if (response) {
                toast.success(response, {
                    autoClose: 2000,
                    position: "top-right"
                })
            }
        }
        catch (error: any) {
            toast.error(error.message, {
                autoClose: 2000,
                position: "top-right"
            })
        }
        finally {
            setIsLoading(false)
            onClose() // Close the modal after deletion
        }
    }

    return (
        <Modal isOpen={isOpen} onClose={onClose} size='xs'>
            <ModalContent>
                <ModalHeader className="flex flex-col gap-1">Delete Question Paper</ModalHeader>
                <ModalBody>
                    <p>
                        You are about to delete the question paper: <strong>{questionPaper.module}</strong> permanently.<br />
                        <b>Are you sure you want to continue?</b>
                    </p>
                </ModalBody>
                <ModalFooter>
                    <Button color="primary" variant="light" onPress={onClose}>
                        Cancel
                    </Button>
                    <Button variant="solid" color="danger" onPress={handleDelete}>
                        Delete
                    </Button>
                </ModalFooter>
                {isLoading && (
                    <div className="absolute w-full h-full bg-white bg-opacity-50 flex justify-center items-center">
                        <Loader />
                    </div>
                )}
            </ModalContent>
        </Modal>
    )
}

export default DeleteQuestionPaperModal
