'use client'
import React, { useEffect, useState } from 'react'
import { Button, Form, Input, Modal, ModalBody, ModalContent, ModalHeader } from '@heroui/react'
import Loader from '../Loader/Loader'
import { Faculty } from '@/interfaces/Interfaces'
import { toast } from 'react-toastify'
import { updateFaculty } from '@/services/api/Faculty'

interface EditFacultyModalProps {
    isOpen: boolean
    onOpenChange: () => void
    facultyData: Faculty | null
}

const EditFacultyModal: React.FC<EditFacultyModalProps> = ({ isOpen, onOpenChange, facultyData }) => {
    const [isLoading, setIsLoading] = useState<boolean>(false)
    const [faculty, setFaculty] = useState<Faculty | null>(facultyData)

    useEffect(() => {
        if (isOpen && facultyData) {
            setFaculty(facultyData)
        }
    }, [isOpen, facultyData])

    const handleReset = () => {
        if (facultyData) {
            setFaculty(facultyData) // Reset to initial data
        }
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!faculty) return
        setFaculty({ ...faculty, [e.target.name]: e.target.value })
    }

    const filterEmptyFields = (data: Faculty): Record<string, any> => {
        const filteredData: Record<string, any> = {}
        for (const [key, value] of Object.entries(data)) {
            filteredData[key] = value === '' ? null : value
        }
        return filteredData
    }

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>, onClose: () => void) => {
        e.preventDefault()
        if (!faculty || !faculty._id) return

        setIsLoading(true)
        const filteredData = filterEmptyFields(faculty)

        try {
            const response = await updateFaculty(faculty._id, filteredData)
            if (response) {
                toast.success("Faculty updated successfully!", { autoClose: 2000 })
                onClose() // Close modal after success
            }
        } catch (error: any) {
            toast.error(error.message || "Failed to update faculty.")
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <Modal isOpen={isOpen} placement="top-center" onOpenChange={onOpenChange} size='xl' scrollBehavior='inside'>
            <ModalContent>
                {(onClose) => (
                    <>
                        <ModalHeader>Edit Faculty</ModalHeader>
                        <ModalBody>
                            <Form onReset={handleReset} onSubmit={(e) => handleSubmit(e, onClose)}>
                                <div className='flex flex-col gap-5 w-full'>
                                    <Input
                                        label="First Name"
                                        variant="bordered"
                                        type='text'
                                        name='first_name'
                                        isRequired
                                        value={faculty?.first_name || ""}
                                        onChange={handleChange}
                                    />
                                    <Input
                                        label="Middle Name (Optional)"
                                        variant="bordered"
                                        type='text'
                                        name='middle_name'
                                        value={faculty?.middle_name || ""}
                                        onChange={handleChange}
                                    />
                                    <Input
                                        label="Last Name (Optional)"
                                        variant="bordered"
                                        type='text'
                                        name='last_name'
                                        value={faculty?.last_name || ""}
                                        onChange={handleChange}
                                    />
                                    <Input
                                        label="Email"
                                        variant="bordered"
                                        type='email'
                                        name='email'
                                        isRequired
                                        value={faculty?.email || ""}
                                        onChange={handleChange}
                                    />
                                    <Input
                                        label="Phone Number"
                                        variant="bordered"
                                        type='text'
                                        name='phone_no'
                                        isRequired
                                        value={faculty?.phone_no || ""}
                                        onChange={handleChange}
                                    />
                                    <Input
                                        label="Joining Date"
                                        variant="bordered"
                                        type='date'
                                        name='join_date'
                                        value={faculty?.join_date || ""}
                                        onChange={handleChange}
                                    />

                                    <div className='flex w-full justify-end gap-3 p-2'>
                                        <Button color="danger" variant='light' type='reset'>
                                            Reset
                                        </Button>
                                        <Button color="primary" type='submit'>
                                            Save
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

export default EditFacultyModal
