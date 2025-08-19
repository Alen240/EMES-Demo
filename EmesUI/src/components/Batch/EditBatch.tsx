'use client'
import React, { useEffect, useState } from 'react'
import { Button, Form, Input, Modal, ModalBody, ModalContent, ModalHeader, Select } from '@heroui/react'
import Loader from '../Loader/Loader'
import { Batch } from '@/interfaces/Interfaces'
import { toast } from 'react-toastify'
import { updateBatch } from '@/services/api/Batch'
import { getFaculties } from '@/services/api/Faculty' // Ensure correct API import

interface Faculty {
    _id: string
    name: string
}

interface EditBatchModalProps {
    isOpen: boolean
    onOpenChange: () => void
    batchData: Batch | null // Ensure batchData is optional
}

const EditBatchModal: React.FC<EditBatchModalProps> = ({ isOpen, onOpenChange, batchData }) => {
    const [isLoading, setIsLoading] = useState<boolean>(false)
    const [facultyList, setFacultyList] = useState<Faculty[]>([]) // Store faculty options
    const [batch, setBatch] = useState<Batch | null>(null)

    // Fetch Faculty List on Modal Open
    useEffect(() => {
        if (isOpen && batchData) {
            setBatch({ ...batchData }) // Ensure batchData is available before updating state
            fetchFaculties()
        }
    }, [isOpen, batchData]) // Keep dependencies constant

    const fetchFaculties = async () => {
        try {
            const response = await getFaculties() // Fetch faculty list
            setFacultyList(response || []) // Ensure it doesn't break if response is undefined
        } catch (error) {
            console.error("Failed to fetch faculties:", error)
            toast.error("Failed to load faculties", { autoClose: 2000 })
        }
    }

    const handleReset = () => {
        if (batchData) setBatch({ ...batchData }) // Reset only if batchData exists
    }

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>, onClose: () => void) => {
        e.preventDefault()
        if (!batch) return // Prevent submission if batch is null

        setIsLoading(true)

        const batch_data: Partial<Batch> = {
            batch_name: batch.batch_name,
            faculty_in_charge: batch.faculty_in_charge,
            program_id: batch.program_id || null,
            start_date: batch.start_date || null,
            status: batch.status,
            end_date: batch.end_date || null
        }

        try {
            const response = await updateBatch(batch._id!, batch_data)
            if (response) {
                toast.success("Batch updated successfully!", { autoClose: 2000 })
                handleReset()
            }
        } catch (error: any) {
            toast.error(error.message, { autoClose: 2000 })
        } finally {
            setIsLoading(false)
            onClose()
        }
    }

    return (
        <Modal isOpen={isOpen} placement="top-center" onOpenChange={onOpenChange} size='xl' scrollBehavior='inside'>
            <ModalContent>
                {(onClose) => (
                    <>
                        <ModalHeader>Edit Batch</ModalHeader>
                        <ModalBody>
                            {batch ? (
                                <Form validationBehavior='native' onReset={handleReset} onSubmit={(e) => handleSubmit(e, onClose)}>
                                    <div className='flex flex-col gap-5 w-full'>
                                        <Input
                                            label="Batch Name"
                                            variant="bordered"
                                            type='text'
                                            name='batch_name'
                                            isRequired
                                            value={batch.batch_name}
                                            onChange={(e) => setBatch((prev) => ({ ...prev!, batch_name: e.target.value }))}
                                        />

                                        {/* Faculty Selection Dropdown */}
                                        <Select
                                            label="Faculty In Charge"
                                            variant="bordered"
                                            name="faculty_in_charge"
                                            isRequired
                                            value={batch.faculty_in_charge}
                                            onChange={(e) => setBatch((prev) => ({ ...prev!, faculty_in_charge: e.target.value }))}
                                            options={facultyList.map((faculty) => ({
                                                label: faculty.name,
                                                value: faculty._id
                                            }))}
                                        />

                                        <Input
                                            label="Program ID"
                                            variant="bordered"
                                            type='text'
                                            name='program_id'
                                            value={batch.program_id || ""}
                                            onChange={(e) => setBatch((prev) => ({ ...prev!, program_id: e.target.value || null }))}
                                        />
                                        <Input
                                            label="Start Date"
                                            variant="bordered"
                                            type='date'
                                            name='start_date'
                                            value={batch.start_date || ""}
                                            onChange={(e) => setBatch((prev) => ({ ...prev!, start_date: e.target.value || null }))}
                                        />
                                        <Input
                                            label="End Date"
                                            variant="bordered"
                                            type='date'
                                            name='end_date'
                                            value={batch.end_date || ""}
                                            onChange={(e) => setBatch((prev) => ({ ...prev!, end_date: e.target.value || null }))}
                                        />
                                        
                                        {/* Status Dropdown */}
                                        <Select
                                            label="Status"
                                            variant="bordered"
                                            name="status"
                                            isRequired
                                            value={batch.status}
                                            onChange={(e) => setBatch((prev) => ({ ...prev!, status: e.target.value as "Active" | "Inactive" }))}
                                            options={[
                                                { label: "Active", value: "Active" },
                                                { label: "Inactive", value: "Inactive" },
                                            ]}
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
                            ) : (
                                <div className="flex justify-center items-center py-10">
                                    <Loader /> {/* Show loader if batch is null */}
                                </div>
                            )}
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

export default EditBatchModal
