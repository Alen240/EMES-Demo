import React from 'react'
import { getQuestions } from '@/services/api/Question'
import QuestionBankTable from '@/components/QuestionBank/QuestionTable'

const QuestionBankPage = async () => {
  const questions = await getQuestions()

  return (
    <div className='flex flex-col gap-3'>
      <div className='flex justify-between gap-3 items-center p-2'>
        <h2 className='font-bold text-3xl'>Question Bank</h2>
      </div>
      <QuestionBankTable data={questions} />
    </div>
  )
}

export default QuestionBankPage
