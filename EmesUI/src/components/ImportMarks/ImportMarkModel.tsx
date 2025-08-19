"use client"
import { importMarks } from "@/services/api/ImportMarks";
import { Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, Button, Form } from "@heroui/react";
import { useActionState, useEffect, useState } from "react";
import { MdOutlineCloudUpload } from "react-icons/md";
import { toast } from "react-toastify";



interface ImportMarksModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedCourse:string
  selectedBatch:string
  markType:string
  semester:number
}

const ImportMarksModal = ({ isOpen, onClose,selectedBatch,markType,selectedCourse ,semester}: ImportMarksModalProps) => {
  const [importState, importAction] = useActionState(importMarks, {
    success: false,
    error: false,
    message: ""
})
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setSelectedFile(file);
    }
  }
  useEffect(() => {
    if (importState.success) {
        toast.success(importState.message)
        onClose()
        
    }
    else if (importState.error) {
        toast.error(importState.message)
        
    }
}, [importState])
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <ModalContent>
        <ModalHeader>Import Marks</ModalHeader>
        <ModalBody>
          {/* <input type="file" accept=".csv" className="border p-2 rounded w-full" /> */}
          <Form action={importAction} onReset={onClose}>
          <div className="flex flex-col items-center justify-center w-full gap-2">
            <label className="flex flex-col items-center justify-center w-full h-full border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-gray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500">
              <div className="flex flex-col items-center justify-center pt-5 pb-6">
                <MdOutlineCloudUpload className='h-16 w-16 text-gray-700' />
                <p className="mb-2 text-sm text-gray-500 dark:text-gray-400"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">csv or xslx</p>
              </div>
              <input id="dropzone-file" name="file" type="file" className="hidden" onChange={handleFileChange} />
              <input type='text' name='batch_id' defaultValue={selectedBatch} hidden />
              <input type='text' name='course_id' defaultValue={selectedCourse} hidden />
              <input type='text' name='mark_type' defaultValue={markType} hidden />
              <input type='text' name='semester' defaultValue={semester} hidden />
            </label>
            {selectedFile && <p>Selected file: {selectedFile.name}</p>}
            <div className='flex w-full justify-between gap-3 p-2'>
              <Button name='Cancel' variant='light' type='reset' >Cancel</Button>
              <Button name='Submit' color='primary' variant='solid' type='submit'>Submit</Button>
            </div>
          </div>
          </Form>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
};

export default ImportMarksModal;
