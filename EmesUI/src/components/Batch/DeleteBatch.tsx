'use client'
import { Batch } from '@/interfaces/Interfaces'
import { Button, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader } from '@heroui/react'
import React, { useEffect, useState } from 'react'
import Loader from '../Loader/Loader'
import { toast } from 'react-toastify'
import { deleteBatch } from '@/services/api/Batch'

interface DeleteBatchModalProps {
    isOpen: boolean
    onClose: () => void
    batchData: Batch
}

const DeleteBatchModal: React.FC<DeleteBatchModalProps> = ({ isOpen, onClose, batchData }) => {

    const [batch, setBatch] = useState(batchData)
    const [isLoading, setIsLoading] = useState<boolean>(false)

    useEffect(() => {
        setBatch(batchData)
    }, [batchData])

    const handleDelete = async () => {
        setIsLoading(true)

        try {
            const response = await deleteBatch(batch._id)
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
                        <ModalHeader className="flex flex-col gap-1">Delete Batch</ModalHeader>
                        <ModalBody>
                            <p>
                                You are about to delete the Batch: <b>{batch.batch_name}</b> permanently.<br /><br />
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

export default DeleteBatchModal