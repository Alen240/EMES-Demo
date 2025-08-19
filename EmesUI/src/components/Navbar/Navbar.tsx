"use client"
import { getFullName } from '@/utilities/utils';
import { Dropdown, DropdownItem, DropdownMenu, DropdownTrigger, User } from '@heroui/react';
import Link from 'next/link'
import Cookies from 'js-cookie';
import { useRouter } from 'next/navigation';
import React from 'react'
// import Logo from './Logo'
import { HiMenuAlt2 } from "react-icons/hi";
import { useUser } from '@/hooks/useUser';

const Navbar = () => {
    const router = useRouter()
    const user = useUser()

    const handleLogout = () => {
        Cookies.remove('access_token')
        router.push("/login")
    }
    return (
        <div className='fixed z-30 top-0 w-full border-b drop-shadow-md dark:bg-gray-800 bg-white'>
            <div className='px-3 py-3 lg:px-5 lg:pl-3'>
                <div className='flex items-center justify-between'>
                    <div className='flex items-center justify-start rtl:justify-end'>
                        <button type='button' className='inline-flex items-center w-10 h-10 p-2 rounded-md text-xl hover:bg-secondary hover:text-white focus:ring-gray-200 md:hidden'>
                            <HiMenuAlt2 />
                        </button>
                        <Link href='/'>
                            {/* <Logo /> */}
                        </Link>
                    </div>
                    <div className='flex items-center mr-1'>
                        <Dropdown placement="bottom-start">
                            <DropdownTrigger>
                                <User
                                    avatarProps={{
                                        name: getFullName(user?.first_name, user?.middle_name, user?.last_name),
                                        color: "primary",
                                        size: "sm",
                                        isBordered: true,
                                    }}
                                    description={user?.role ?? ""}
                                    name={getFullName(user?.first_name, user?.middle_name, user?.last_name)}
                                    as="button"
                                    className="transition-transform"
                                />
                            </DropdownTrigger>
                            <DropdownMenu aria-label="User Actions" variant="flat">
                                <DropdownItem key="settings" href='/faculty/dashboard/profile'>My Profile</DropdownItem>
                                <DropdownItem key="logout" color="danger" onPress={handleLogout}>
                                    Log Out
                                </DropdownItem>
                            </DropdownMenu>
                        </Dropdown>

                    </div>
                </div>
            </div>
        </div>
    )
}

export default Navbar