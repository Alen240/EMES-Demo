


'use client';
import { Button, Input, Tooltip, useDisclosure } from '@heroui/react';
import { AgGridReact } from 'ag-grid-react';
import { AllCommunityModule, ColDef, ModuleRegistry } from 'ag-grid-community';
import React, { useEffect, useState, useMemo } from 'react';
import { MdSearch } from 'react-icons/md';
import { Student } from '@/interfaces/Interfaces';
import AddMarksModal from './AddMarksModel';

ModuleRegistry.registerModules([AllCommunityModule]);

const StudentListTable = ({ data }) => {
    const [selectedStudent, setSelectedStudent] = useState(null);
    const { isOpen, onOpen, onClose } = useDisclosure();

    const handleAddMarks = (studentData) => {
        setSelectedStudent(studentData);
        onOpen();
    };

    const addMarksButton = (props) => {
        return (
            <Tooltip content='Add Marks' showArrow={true} color='primary' delay={1000} closeDelay={100} offset={-2}>
                <Button variant='solid' size='sm' color='primary' onPress={() => handleAddMarks(props.data)}>Add Marks</Button>
            </Tooltip>
        );
    };

    const [columnDefs, setColumnDefs] = useState<ColDef[]>([
        {
            field: "full_name",
            headerName: "Name",
            valueGetter: (params) => {
                const firstName = params.data.first_name || '';
                const middleName = params.data.middle_name || '';
                const lastName = params.data.last_name || '';
                return `${firstName} ${middleName} ${lastName}`.trim();
            },
            sort: "asc"
        },
        { field: "batch.batch_name", headerName: "Batch", filter: true },
        { field: "program.program_name", headerName: "Program", filter: true },
        { field: "add_marks", headerName: "Add Marks", cellRenderer: addMarksButton }
    ]);

    const [searchContent, setSearchContent] = useState("");
    const [rowData, setRowData] = useState([]);

    useEffect(() => {
        setRowData(data);
    }, [data]);

    return (
        <div className='ag-theme-quartz flex flex-col gap-3'>
            <div className='flex justify-between'>
                <div className='flex gap-2 items-center p-2'>
                    <Input
                        className='border w-64 rounded-lg'
                        startContent={<MdSearch />}
                        placeholder='Search here...'
                        type='text'
                        isClearable
                        onChange={(e) => setSearchContent(e.target.value)}
                    />
                </div>
            </div>

            <AgGridReact
                rowData={rowData}
                columnDefs={columnDefs}
                quickFilterText={searchContent}
                domLayout='autoHeight'
                pagination={true}
                paginationPageSize={10}
                paginationPageSizeSelector={[10, 20, 50, 100]}
            />

            {selectedStudent && (
                <AddMarksModal
                    isOpen={isOpen}
                    onClose={onClose}
                    studentData={selectedStudent}
                />
            )}
        </div>
    );
};

export default StudentListTable;
