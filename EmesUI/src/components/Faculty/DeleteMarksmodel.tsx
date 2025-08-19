'use client'
import React, { useEffect, useState } from 'react'
import {
  Button,
  Modal,
  ModalBody,
  ModalContent,
  ModalHeader,
} from '@heroui/react'
import Loader from '../Loader/Loader'
import { toast } from 'react-toastify'
import { deleteMarks } from '@/services/api/Marks'
import { MarkRecord } from '@/interfaces/Interfaces'   

interface DeleteMarksModalProps {
  isOpen: boolean
  onClose: () => void
  markData: MarkRecord | null   
  onSuccess: () => void
}

const DeleteMarksModal: React.FC<DeleteMarksModalProps> = ({
  isOpen,
  onClose,
  markData,
  onSuccess,
}) => {
  const [mark, setMark] = useState<MarkRecord | null>(markData)  //  MarkRecord
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (isOpen && markData) setMark(markData)
  }, [isOpen, markData])

  const handleDelete = async () => {
    if (!mark?._id) {
      toast.error('Mark ID is missing.', { autoClose: 2000 })
      return
    }

    setIsLoading(true)
    try {
      await deleteMarks(mark._id)  //  _id now exists on MarkRecord
      toast.success('Marks deleted successfully!', { autoClose: 2000 })
      onSuccess()
      onClose()
    } catch (error: any) {
      toast.error(error.message || 'Failed to delete marks', { autoClose: 2000 })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      placement="center"   
      onOpenChange={onClose}
      size="md"
      scrollBehavior="inside"
    >
      <ModalContent>
        {() => (
          <>
            <ModalHeader className="text-red-600 font-semibold">
              Confirm Delete
            </ModalHeader>

            <ModalBody className="flex flex-col gap-5 p-6"> 
              <p className="text-center">
                You are about to{' '}
                <span className="font-bold text-red-500">permanently delete</span> this marks record.
              </p>

              <div className="bg-gray-100 rounded-lg p-4 text-sm">
                <p>
                  <span className="font-semibold">Student:</span>{' '}
                  {mark?.studentName}
                </p>
                <p>
                  <span className="font-semibold">Course:</span>{' '}
                  {mark?.courseName}
                </p>
              </div>

              <p className="font-semibold text-red-500 text-center">
                This action cannot be undone. Are you sure you want to continue?
              </p>

              <div className="flex justify-center gap-4 pt-2">
                <Button color="primary" variant="light" onPress={onClose} isDisabled={isLoading}>
                  Cancel
                </Button>
                <Button color="danger" onPress={handleDelete} isDisabled={isLoading}>
                  {isLoading ? 'Deleting...' : 'Delete'}
                </Button>
              </div>
            </ModalBody>

            {isLoading && (
              <div className="absolute inset-0 bg-white bg-opacity-50 flex justify-center items-center rounded-2xl">
                <Loader />
              </div>
            )}
          </>
        )}
      </ModalContent>
    </Modal>
  )
}

export default DeleteMarksModal
