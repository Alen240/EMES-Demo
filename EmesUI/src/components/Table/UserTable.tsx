'use client'
import { getKeyValue, Input, Pagination, SortDescriptor, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow, Selection, Dropdown, DropdownTrigger, Button, DropdownMenu, DropdownItem } from '@heroui/react'
import React, { useEffect, useMemo, useState } from 'react'
import Loader from '../Loader/Loader'
import { IoChevronDownCircleOutline } from 'react-icons/io5'
import { Course } from '@/interfaces/Interfaces'

const UserTable = ({data}: any) => {

    const columns = [
        {name: "Course Code", uid: "course_code", sortable: true},
        {name: "Course Name", uid: "course_name", sortable: true},
        {name: "Semester", uid: "semester", sortable: true},
        {name: "Program", uid: "program_name", sortable: true},
        {name: "Actions", uid: "actions"},
      ];

    const INITIAL_VISIBLE_COLUMNS = ["course_name", "program_name"]

    const [selectedKeys, setSelectedKeys] = React.useState<Selection>(new Set([]));
    const [visibleColumns, setVisibleColumns] = React.useState<Selection>(
        new Set(INITIAL_VISIBLE_COLUMNS),
      );

    const [sortDescriptor, setSortDescriptor] = useState<SortDescriptor>({
        column: "first_name",
        direction: "ascending"
    })
    const [page, setPage] = useState(1)
    const [isClient, setIsClient] = useState(false); // State to check if it's client-side

    const rowsPerPage = 3
    const pages = Math.ceil(data.length / rowsPerPage)
    const items = useMemo(() => {
        const start = (page - 1) * rowsPerPage
        const end = start + rowsPerPage
        return data.slice(start, end)
    }, [page, data])

    const headerColumns = React.useMemo(() => {
        if (visibleColumns === "all") return columns;
    
        return columns.filter((column) => Array.from(visibleColumns).includes(column.uid));
      }, [visibleColumns]);

    const bottomContent = React.useMemo(() => {
        return (
            <div className="flex w-full justify-center">
                <Pagination
                    isCompact
                    showControls
                    showShadow
                    color="primary"
                    page={page}
                    total={pages}
                    onChange={(page) => setPage(page)}
                />
            </div>
        )
    }, [])

    const topContent = React.useMemo(() => {
        return (
            <Dropdown>
              <DropdownTrigger className="hidden sm:flex">
                <Button endContent={<IoChevronDownCircleOutline className="text-small" />} variant="flat">
                  Columns
                </Button>
              </DropdownTrigger>
              <DropdownMenu
                disallowEmptySelection
                aria-label="Table Columns"
                closeOnSelect={false}
                selectedKeys={visibleColumns}
                selectionMode="multiple"
                onSelectionChange={setVisibleColumns}
              >
                {columns.map((column) => (
                  <DropdownItem key={column.uid} className="capitalize">
                    {column.name}
                  </DropdownItem>
                ))}
              </DropdownMenu>
            </Dropdown>
        )
    },[visibleColumns])

    useEffect(() => {
        setIsClient(true);
    }, []);

    if (!isClient) {
        return <Loader />; 
    }

    return (
        <Table
            aria-label="Dynamic table"
            isHeaderSticky
            selectionMode='multiple'
            topContent={topContent}
            topContentPlacement='outside'
            bottomContent={bottomContent}
            bottomContentPlacement='outside'
            sortDescriptor={sortDescriptor}
            onSortChange={setSortDescriptor}
        >
            <TableHeader columns={headerColumns}>
                {(column) => <TableColumn key={column.uid} allowsSorting={column.sortable}>{column.name}</TableColumn>}
            </TableHeader>
            <TableBody items={items} emptyContent={'No data to display'}>
                {(item: any) => (
                    <TableRow key={item._id}>
                        {(columnKey) => (
                            <TableCell key={String(columnKey)}>{getKeyValue(item, columnKey)}</TableCell>
                        )}
                    </TableRow>
                )}
            </TableBody>
        </Table>
    )
}

export default UserTable