'use client'
import { Button, useDisclosure } from '@heroui/react'
import ImportFacultiesModal from './ImportFacultiesModel'
import { MdImportExport } from 'react-icons/md'

const ImportFacultiesButton = () => {

  const { isOpen, onOpen, onOpenChange } = useDisclosure();

  return (
    <div>
      <Button onPress={onOpen} className='p-3 border bg-primary hover:bg-secondary rounded-lg text-white duration-300' endContent={<MdImportExport />}>Import</Button>
      <ImportFacultiesModal isOpen={isOpen} onOpenChange={onOpenChange} />
    </div>
  )
}

export default ImportFacultiesButton