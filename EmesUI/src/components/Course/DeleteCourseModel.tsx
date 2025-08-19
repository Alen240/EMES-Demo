'use client'
import { Course } from '@/interfaces/Interfaces'
import { Button, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader } from '@heroui/react'
import React, { useEffect, useState } from 'react'
import Loader from '../Loader/Loader'
import { toast } from 'react-toastify'
import { deleteCourse } from '@/services/api/Course'

interface DeleteCourseModalProps {
    isOpen: boolean
    onClose: () => void
    courseData: Course
}

const DeleteCourseModal: React.FC<DeleteCourseModalProps> = ({ isOpen, onClose, courseData }) => {

    const [course, setCourse] = useState(courseData)
    const [isLoading, setIsLoading] = useState<boolean>(false)

    useEffect(() => {
        setCourse(courseData)
    }, [courseData])

    const handleDelete = async () => {
        setIsLoading(true)

        try {
            const response = await deleteCourse(course._id)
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
            setIsLoading(false);
            onClose()
        }
    }

    return (
        <Modal isOpen={isOpen} onClose={onClose} size='xs'>
            <ModalContent>
                {(onClose) => (
                    <>
                        <ModalHeader className="flex flex-col gap-1">Delete Program</ModalHeader>
                        <ModalBody>
                            <p>
                                You are about to delete the Course: <b>{course.course_name}</b> permanently.<br /><br />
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
                    </>
                )}
            </ModalContent>
        </Modal>
    )
}

export default DeleteCourseModal