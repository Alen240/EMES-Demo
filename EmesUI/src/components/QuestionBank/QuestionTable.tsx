'use client'
import { Button, Input, Tooltip, useDisclosure } from '@heroui/react'
import React, { useEffect, useMemo, useState } from 'react'
import { AgGridReact } from 'ag-grid-react'
import { AllCommunityModule, ColDef, ModuleRegistry, RowSelectionOptions } from 'ag-grid-community';
import { MdOutlineEdit, MdSearch } from 'react-icons/md'
import AddQuestionButton from './AddQuestionButton'
import { FaRegTrashAlt } from 'react-icons/fa';
import { Question } from '@/interfaces/Interfaces'
import EditQuestionModal from './EditQuestionModel'
import DeleteQuestionPaperModal from './DeleteQuestionModel'
import { toast } from 'react-toastify';
import { deleteQuestion } from '@/services/api/Question'; // assuming deleteQuestion is your API function

ModuleRegistry.registerModules([AllCommunityModule]);

interface QuestionTableProps {
  data: Question[]
}

const QuestionsTable: React.FC<QuestionTableProps> = ({ data }) => {

  const [selectedQuestion, setSelectedQuestion] = useState<Question | null>(null);
  const [searchContent, setSearchContent] = useState("")
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [deleteModalOpen, setDeleteModalOpen] = useState(false)

  const handleEdit = (questionData: Question) => {
    setSelectedQuestion(questionData)
    onOpen()
  }

  const handleDelete = (questionData: Question) => {
    setSelectedQuestion(questionData)
    setDeleteModalOpen(true)
  }

  const actionButtons = (props: any) => {
    return (
      <div className='p-1 flex gap-1'>
        <Tooltip content='Edit' showArrow={true} color='primary' delay={1000} closeDelay={100} offset={-2}>
          <Button variant='light' size='sm' color='primary' onPress={(e) => handleEdit(props.data)}><MdOutlineEdit className='w-5 h-5' /></Button>
        </Tooltip>
        <Tooltip content='Delete' showArrow={true} color='danger' delay={1000} closeDelay={100} offset={-2}>
          <Button variant='light' size='sm' color='danger' onPress={(e) => handleDelete(props.data)}><FaRegTrashAlt className='w-5 h-5' /></Button>
        </Tooltip>
      </div>
    )
  }

  const [columnDefs, setColumnDefs] = useState<ColDef[]>([
    { field: "question_text", headerName: "Question", filter: true },
    { field: "marks", headerName: "Marks", filter: true },
    { field: "module", headerName: "Module", filter: true },
    { field: "type", headerName: "Question Type", filter: true },
    { field: "actions", headerName: "Actions", cellRenderer: actionButtons }
  ])

  const [rowData, setRowData] = useState<Question[]>([])
  useEffect(() => {
    setRowData(data)
  }, [data])

  const rowSelection = useMemo<RowSelectionOptions | 'single' | 'multiple'>(() => {
    return {
      mode: "multiRow",
      enableClickSelection: true,
    };
  }, []);

  const paginationPageSize = 10;
  const paginationPageSizeSelector = [10, 20, 50, 100];

  return (
    <div className='ag-theme-quartz flex flex-col gap-3'>
      <div className='flex justify-between'>
        <Input
          className='border max-w-[44%] rounded-lg'
          startContent={<MdSearch />}
          placeholder='Search here...'
          type='text'
          isClearable
          onChange={(e) => setSearchContent(e.target.value)}
        />
        <AddQuestionButton />
      </div>

      <AgGridReact
        rowData={rowData}
        columnDefs={columnDefs}
        quickFilterText={searchContent}
        domLayout='autoHeight'
        pagination={true}
        paginationPageSize={paginationPageSize}
        paginationPageSizeSelector={paginationPageSizeSelector}
        rowSelection={rowSelection}
      />

      {selectedQuestion && (<EditQuestionModal
        isOpen={isOpen}
        onOpenChange={onClose}
        questionData={selectedQuestion} />)}

      {selectedQuestion && (<DeleteQuestionPaperModal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        questionPaperData={selectedQuestion}
      />)}
    </div>
  )
}

export default QuestionsTable
