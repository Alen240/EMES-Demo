'use client';
import React, { useEffect, useState } from 'react';
import {Button,Form,Input,Modal,ModalBody,ModalContent,ModalHeader,} from '@heroui/react';
import Loader from '../Loader/Loader';
import { Mark } from '@/interfaces/Interfaces';
import { toast } from 'react-toastify';
import { updateMarks } from '@/services/api/Marks';


interface EditMarksModalProps {
  isOpen: boolean;
  onClose: () => void;
  markData: Mark | null;
  onSuccess: () => void; // callback for successful update
}

const EditMarksModal: React.FC<EditMarksModalProps> = ({
  isOpen,
  onClose,
  markData,
  onSuccess,
}) => {
  const [mark, setMark] = useState<Mark | null>(markData);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (isOpen && markData) setMark(markData);
  }, [isOpen, markData]);

  const handleReset = () => {
    if (markData) setMark(markData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!mark) return;
    setMark({ ...mark, [e.target.name]: e.target.value });
  };

  const filterEmptyFields = (data: Mark) => {
    const filtered: Record<string, any> = {};
    Object.entries(data).forEach(([key, value]) => {
      filtered[key] = value === '' ? null : value;
    });
    return filtered;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!mark || !mark._id) return;

    setIsLoading(true);
    const filteredData = filterEmptyFields(mark);

    try {
      await updateMarks(mark._id, filteredData);
      toast.success('Marks updated successfully!', { autoClose: 2000 });
      onSuccess(); // trigger table refresh
    } catch (error: any) {
      toast.error(error.message || 'Failed to update marks.');
    } finally {
      setIsLoading(false);
    }
  };

  // 🟢 Helper to display only existing mark fields
  const renderMarkFields = () => {
    if (!mark) return null;

    const fields: { key: keyof Mark; label: string }[] = [
      { key: 'first_internal', label: 'First Internal' },
      { key: 'second_internal', label: 'Second Internal' },
      { key: 'assignment1', label: 'Assignment 1' },
      { key: 'assignment2', label: 'Assignment 2' },
      { key: 'class_performance', label: 'Class Performance' },
    ];

    return fields
      .filter((f) => mark[f.key] !== null && mark[f.key] !== undefined)
      .map((f) => (
        <Input
          key={f.key}
          label={f.label}
          variant="bordered"
          type="number"
          name={f.key}
          value={mark[f.key] ?? ''}
          onChange={handleChange}
        />
      ));
  };

  return (
    <Modal
      isOpen={isOpen}
      placement="top-center"
      onOpenChange={onClose}
      size="xl"
      scrollBehavior="inside"
    >
      <ModalContent>
        {(onCloseModal) => (
          <>
            <ModalHeader>Edit Marks</ModalHeader>
            <ModalBody>
              <Form onReset={handleReset} onSubmit={handleSubmit}>
                <div className="flex flex-col gap-5 w-full">
                  {/* 🟢 Always show student + course names */}
                  <Input
                    label="Student"
                    variant="bordered"
                    value={mark?.studentName ?? ''}
                    isReadOnly
                  />
                  <Input
                    label="Course"
                    variant="bordered"
                    value={mark?.courseName ?? ''}
                    isReadOnly
                  />

                  {/* 🟢 Show only marks that exist */}
                  {renderMarkFields()}

                  <div className="flex w-full justify-end gap-3 p-2">
                    <Button color="danger" variant="light" type="reset">
                      Reset
                    </Button>
                    <Button color="primary" type="submit">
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
  );
};

export default EditMarksModal;
