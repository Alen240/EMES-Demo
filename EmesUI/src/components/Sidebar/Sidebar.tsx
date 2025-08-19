

// LOGO PADDING AND CORRECTION

"use client"
import { useUser } from '@/hooks/useUser'
import { cn } from '@/lib/utils'
import { jwtDecode } from 'jwt-decode'
import { cookies } from 'next/headers'
import Link from 'next/link'
import { redirect, usePathname } from 'next/navigation'
import React, { useState } from 'react'
import { BsPeople } from 'react-icons/bs'
import { CiBoxList } from 'react-icons/ci'
import { FaClipboardList, FaUserAlt, FaUserGraduate } from 'react-icons/fa'
import { FaUsersGear, FaXTwitter } from 'react-icons/fa6'
import { GoHome, GoHomeFill } from 'react-icons/go'
import { HiOutlineClipboardCheck } from 'react-icons/hi'
// import { HiMiniAcademicCap, HiMiniChatBubbleBottomCenterText, HiMiniCursorArrowRays, HiMiniPhoneXMark, HiMiniShieldExclamation } from 'react-icons/hi2'
import { IoBarChart, IoPeople } from 'react-icons/io5'
import { PiStudent, PiStudentFill } from 'react-icons/pi'
import { RiArrowLeftDoubleFill, RiNumbersFill, RiNumbersLine } from 'react-icons/ri'

// type Props = {}
interface SideNavItemType {
    icon?: {
        icon: React.ReactNode
        fillIcon: React.ReactNode
    }
    label: string;
    href: string;
}

// const sidebarItems: SideNavItemType[] = [
//     {
//         href: "/dashboard",
//         label: "Dashboard",
//         icon: {
//             icon: <GoHome />,
//             fillIcon: <GoHomeFill />
//         }
//     },
//     {
//         href: "/dashboard/faculty",
//         label: "Faculty",
//         icon: {
//             icon: <FaUserAlt />,
//             fillIcon: <FaUserAlt />
//         }
//     },
//     {
//         href: "/dasboard/student",
//         label: "Student",
//         icon: {
//             icon: <FaUserAlt />,
//             fillIcon: <FaUserAlt />
//         }
//     },
//     {
//         href: "/home/program",
//         label: "Program",
//         icon: {
//             icon: <FaUserAlt />,
//             fillIcon: <FaUserAlt />
//         }
//     },
//     {
//         href: "/home/course",
//         label: "Course",
//         icon: {
//             icon: <FaUserAlt />,
//             fillIcon: <FaUserAlt />
//         }
//     },
//     {
//         href: "/home/batch",
//         label: "Batch",
//         icon: {
//             icon: <FaUserAlt />,
//             fillIcon: <FaUserAlt />
//         }
//     },

// ]

const items={
    admin:[
        {
            href: "/admin/dashboard",
            label: "Dashboard",
            icon: {
                icon: <GoHome />,
                fillIcon: <GoHomeFill />
            }
        },
        {
            href: "/admin/faculties",
            label: "Faculty",
            icon: {
                icon: <FaUserAlt />,
                fillIcon: <FaUserAlt />
            }
        },
        {
            href: "/admin/students",
            label: "Student",
            icon: {
                icon: <FaUserGraduate />,
                fillIcon: <FaUserGraduate />
            }
        },
        {
            href: "/admin/program",
            label: "Program",
            icon: {
                icon: <FaClipboardList />,
                fillIcon: <FaClipboardList />
            }
        },
        {
            href: "/admin/course",
            label: "Course",
            icon: {
                icon: <CiBoxList />,
                fillIcon: <CiBoxList />
            }
        },
        {
            href: "/admin/batch",
            label: "Batch",
            icon: {
                icon: <IoBarChart />,
                fillIcon: <IoBarChart />
            }
        },
        {
            href: "/admin/users",
            label: "Users",
            icon: {
                icon: <FaUsersGear />,
                fillIcon: <FaUsersGear />
            }
        },
    
    ],
    faculty:[
        

        {
            href: "/faculty/dashboard",
            label: "Dashboard",
            icon: {
                icon: <GoHome />,
                fillIcon: <GoHomeFill />
            }
        },
        {
            href: "/faculty/dashboard/marktabs",
            label: "View Marks",
            icon: {
                icon: <RiNumbersLine />,
                fillIcon: <RiNumbersFill />
            }
        },
        {
            href: "/faculty/dashboard/StudentList",
            label: "Student List",
            icon: {
                icon: <PiStudent />,
                fillIcon: <PiStudentFill />
            }
        },

        {
            href: "/faculty/dashboard/import_marks",
            label: "Import Student Marks",
            icon: {
                icon:<BsPeople />,
                fillIcon: <IoPeople />
            }
        },
    ],
    student:[
        {
            href: "/faculty/dashboard/import_marks",
            label: "View Marks",
            icon: {
                icon: <FaUserAlt />,
                fillIcon: <FaUserAlt />
            }
        },
    ],
}

export default function SidebarLay() {
    const [isSidebarOpen, setSidebarOpen] = useState(true)
  
 
    const user=useUser()
    

    let sidebarItems:SideNavItemType[] = [];
    if (user?.role === 'Admin') {
        sidebarItems = items.admin;
    } else if (user?.role === 'Student') {
        sidebarItems = items.student;
    } else if (user?.role === 'Faculty') {
        sidebarItems = items.faculty;
    }
    return (
        <div className="flex">
            {/* Sidebar */}
            <div className={cn(
                "fixed top-0 left-0 z-40 h-screen overflow-auto w-fit md:pr-4 pr-2 pt-3 flex flex-col gap-3 border-r-[1px] bg-black text-white transition-all duration-300",
                isSidebarOpen ? "md:w-[280px] w-[230px]" : "w-[70px]" // Sidebar collapses to 70px on close
            )}>
                {/* logo */}
                <HoverContainer>
                    <Link className="text-4xl text-white mx-auto" href={"/home"}>
                        {/* Logo with padding adjustments */}
                        <div className={cn(
                            'flex flex-row items-center leading-none text-secondary',
                            !isSidebarOpen ? 'ml-2' : 'ml-4' // Ensure padding is adjusted when sidebar is collapsed
                        )}>
                            <HiOutlineClipboardCheck className='h-10 w-10 text-white' />

                            {isSidebarOpen && <p className='text-[24px] text-white ml-1 font-bold'>EMES</p>} {/* Display the text only when the sidebar is open */}
                        </div>
                    </Link>
                </HoverContainer>

                {/* SideNavitems */}
                <div className="flex flex-col gap-1 mx-auto mt-2"> {/* Adjusted spacing between items */}
                    {sidebarItems.map((d, i) => (
                        <HoverContainer key={i}>
                            <SideNavItem
                                icon={d.icon}
                                href={d.href}
                                isSidebarOpen={isSidebarOpen}
                                label={d.label}
                            />
                        </HoverContainer>
                    ))}
                </div>

                {/* sidebar toggle button */}
                <HoverContainer>
                    <RiArrowLeftDoubleFill
                        onClick={() => setSidebarOpen(!isSidebarOpen)}
                        className={cn("text-white transition-all text-3xl", !isSidebarOpen && "rotate-180")} /> {/* Slightly smaller toggle icon */}
                </HoverContainer>
            </div>

            {/* Content Section */}
            <div className={cn(
                "flex-1 min-h-screen p-6 ml-0 transition-all",
                isSidebarOpen ? "ml-[230px]" : "ml-[70px]" // Adjust content margin dynamically based on sidebar state
            )}>
                {/* Content goes here */}
            </div>
        </div>
    )
}

function SideNavItem({ href, isSidebarOpen, icon, label }: SideNavItemType & { isSidebarOpen: boolean }) {
    const pathname = usePathname();
    const isActivePage = pathname == href;
    return (
        <Link href={href} className="flex gap-3 items-center cursor-pointer justify-start px-4 py-3 relative group"> {/* Added more padding for proper alignment */}
            {/* Icon */}
            <div className="w-[30px] h-[30px] text-2xl text-white transition-colors duration-300 ease-in-out hover:text-[#00FFFF]">
                {isActivePage ? icon?.fillIcon : icon?.icon}
            </div>

            {/* Tooltip: Show on hover when sidebar is collapsed */}
            {!isSidebarOpen && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-full w-max bg-black text-white text-sm rounded-md py-1 px-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10 hover:bg-blue-500">
                    {label} {/* This will show the label on hover */}
                </div>
            )}

            {/* label */}
            {isSidebarOpen && (
                <p className={cn(
                    "text-lg hidden md:block pr-4 transition-all",
                    isActivePage && "font-bold text-white", // Active text color
                    !isActivePage && "text-gray-400 hover:text-[#00FFFF]" // Inactive text color and hover effect with electric blue
                )}>
                    {label}
                </p>
            )}
        </Link>
    )
}

function HoverContainer({
    children, className
}: { children: React.ReactNode; className?: string }) {
    return (
        <div className="p-2 transition-all rounded-md cursor-pointer hover:bg-[#333333] w-fit"> {/* Reduced padding for hover effect */}
            {children}
        </div>
    )
}
