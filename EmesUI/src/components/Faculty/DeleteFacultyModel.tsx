'use client'
import { Faculty } from '@/interfaces/Interfaces'
import { Button, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader } from '@heroui/react'
import React, { useEffect, useState } from 'react'
import Loader from '../Loader/Loader'
import { toast } from 'react-toastify'
import { deleteFaculty } from '@/services/api/Faculty'

interface DeleteFacultyModalProps {
    isOpen: boolean
    onClose: () => void
    facultyData: Faculty
}

const DeleteFacultyModal: React.FC<DeleteFacultyModalProps> = ({ isOpen, onClose, facultyData }) => {

    const [faculty, setFaculty] = useState(facultyData)
    const [isLoading, setIsLoading] = useState<boolean>(false)

    useEffect(() => {
        setFaculty(facultyData)
    }, [facultyData])

    const handleDelete = async () => {
        if (!faculty?._id) {
            toast.error("Faculty ID is missing.", {
                autoClose: 2000,
                position: "top-right"
            });
            return;
        }
    
        setIsLoading(true);
    
        try {
            const response = await deleteFaculty(faculty._id);
            if (response) {
                toast.success(response, {
                    autoClose: 2000,
                    position: "top-right"
                });
            }
        }
        catch (error: any) {
            toast.error(error.message, {
                autoClose: 2000,
                position: "top-right"
            });
        }
        finally {
            setIsLoading(false);
            onClose();
        }
    };
    
    return (
        <Modal isOpen={isOpen} onClose={onClose} size='xs'>
            <ModalContent>
                {(onClose) => (
                    <>
                        <ModalHeader className="flex flex-col gap-1">Delete Faculty</ModalHeader>
                        <ModalBody>
                            <p>
                                You are about to delete the Faculty: <b>{faculty.first_name} {faculty.last_name}</b> permanently.<br /><br />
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

export default DeleteFacultyModal
