'use client'
import { Program } from '@/interfaces/Interfaces'
import { Button, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader } from '@heroui/react'
import React, { useEffect, useState } from 'react'
import Loader from '../Loader/Loader'
import { toast } from 'react-toastify'
import { deleteProgram } from '@/services/api/Program'

interface DeleteProgramModalProps {
    isOpen: boolean
    onClose: () => void
    programData: Program
}

const DeleteProgramModal: React.FC<DeleteProgramModalProps> = ({ isOpen, onClose, programData }) => {

    const [program, setProgram] = useState(programData)
    const [isLoading, setIsLoading] = useState<boolean>(false)

    useEffect(() => {
        setProgram(programData)
    }, [programData])

    const handleDelete = async () => {
        setIsLoading(true)

        try {
            const response = await deleteProgram(program._id)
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
                                You are about to delete the program: {program.program_name} permanently.<br />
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

export default DeleteProgramModal