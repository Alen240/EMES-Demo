# from fastapi import APIRouter, HTTPException, status, Query
# from emes.schemas.course import Course
# from emes.schemas.mapping import CourseAssignment
# from emes.services.course_services import course_mgr
# from emes.services.mapping_services import mapping_mgr

# router = APIRouter()

# @router.post("/create/")
# async def create_course(course: Course):
#     try:
#         result = await course_mgr.add_course_to_db(course)
#         if not result or not getattr(result, "inserted_id", None):
#             raise HTTPException(
#                 status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
#                 detail="Failed to insert course into the database",
#             )
#         return {"message": "Course Added Successfully"}
#     except Exception as e:
#         raise HTTPException(status_code=500, detail=str(e))

# @router.get("/")
# async def get_courses():
#     try:
#         course_data = await course_mgr.get_all_courses()
#         if not course_data:  # Ensure empty list is returned instead of None
#             return []
#         return course_data
#     except Exception as e:
#         print(f"Error in get_courses: {str(e)}")  # Debugging print
#         raise HTTPException(status_code=500, detail=str(e))


# @router.get("/{course_id}/")
# async def get_course_by_id(course_id: str):
#     try:
#         course_data = await course_mgr.get_course_by_id(course_id)
#         if course_data is None:
#             raise HTTPException(
#                 status_code=status.HTTP_404_NOT_FOUND,
#                 detail="Course not found",
#             )
#         return course_data
#     except Exception as e:
#         raise HTTPException(status_code=500, detail=str(e))

# @router.put("/{course_id}/")
# async def update_course(course_id: str, course: Course):
#     try:
#         result = await course_mgr.update_course_in_db(course_id, course)
#         if not result or getattr(result, "matched_count", 0) == 0:
#             raise HTTPException(
#                 status_code=status.HTTP_404_NOT_FOUND,
#                 detail="Course not found",
#             )
#         return {"message": "Course Updated Successfully"}
#     except Exception as e:
#         raise HTTPException(status_code=500, detail=str(e))

# @router.delete("/{course_id}/")
# async def delete_program(course_id: str):
#     try:
#         result = await course_mgr.delete_course_in_db(course_id)
#         if not result or getattr(result, "deleted_count", 0) == 0:
#             raise HTTPException(
#                 status_code=status.HTTP_404_NOT_FOUND,
#                 detail="Course not found",
#             )
#         return {"message": "Course Deleted Successfully"}
#     except Exception as e:
#         raise HTTPException(status_code=500, detail=str(e))


# @router.post("/{course_id}/assign/")
# async def assign_course(course_id: str, assignment_data: CourseAssignment):
#     try:
#         result = await course_mgr.assign_course(course_id, assignment_data)
#         if not result:
#             raise HTTPException(
#                 status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
#                 detail="Failed to assign course in database",
#             )
#         return {"message": "Course Assigned Successfully"}
#     except Exception as e: 
#         raise (e)


# # @router.get("/course-with-faculty")
# # async def get_courses_with_faculty(semester: int, batch_id: str):
# #     try:
# #         result = await course_mgr.get_courses_with_faculty(semester, batch_id)
# #         return result
# #     except Exception as e:
# #         raise e
    
# @router.get("/course_assigned/faculty/{user_id}/")
# async def get_course_assignment_of_faculty(user_id: str):
#     return await course_mgr.get_course_assignments(user_id)




# @router.get("/course-with-faculty")
# async def get_courses_with_faculty(semester: int = Query(...), batch_id: str = Query(...)):
#     """
#     Fetch courses with assigned faculty for a specific batch and semester.
#     """
#     try:
#         return await course_mgr.get_courses_with_faculty(semester, batch_id)
#     except Exception as e:
#         raise HTTPException(status_code=500, detail=str(e))





from fastapi import APIRouter, HTTPException, status, Query
from emes.schemas.course import Course
from emes.schemas.mapping import CourseAssignment
from emes.services.course_services import course_mgr
from emes.services.mapping_services import mapping_mgr

router = APIRouter()


@router.post("/create/")
async def create_course(course: Course):
    try:
        result = await course_mgr.add_course_to_db(course)
        if not result or not getattr(result, "inserted_id", None):
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Failed to insert course into the database",
            )
        return {"message": "Course Added Successfully"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/")
async def get_courses():
    try:
        course_data = await course_mgr.get_all_courses()
        return course_data or []  # Return empty list if no courses
    except Exception as e:
        print(f"Error in get_courses: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/{course_id}/")
async def get_course_by_id(course_id: str):
    try:
        course_data = await course_mgr.get_course_by_id(course_id)
        if course_data is None:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Course not found",
            )
        return course_data
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.put("/{course_id}/")
async def update_course(course_id: str, course: Course):
    try:
        result = await course_mgr.update_course_in_db(course_id, course)
        if not result or getattr(result, "matched_count", 0) == 0:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Course not found",
            )
        return {"message": "Course Updated Successfully"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.delete("/{course_id}/")
async def delete_course(course_id: str):
    try:
        result = await course_mgr.delete_course_in_db(course_id)
        if not result or getattr(result, "deleted_count", 0) == 0:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Course not found",
            )
        return {"message": "Course Deleted Successfully"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/{course_id}/assign/")
async def assign_course(course_id: str, assignment_data: CourseAssignment):
    try:
        result = await course_mgr.assign_course(course_id, assignment_data)
        if not result:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Failed to assign course in database",
            )
        return {"message": "Course Assigned Successfully"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/course_assigned/faculty/{user_id}/")
async def get_course_assignment_of_faculty(user_id: str):
    """
    Get all courses assigned to a specific faculty.
    """
    try:
        return await course_mgr.get_course_assignments(user_id)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/course-with-faculty")
async def get_courses_with_faculty(
    semester: int = Query(...), batch_id: str = Query(...)
):
    """
    Fetch courses with assigned faculty for a specific batch and semester.
    """
    try:
        return await course_mgr.get_courses_with_faculty(semester, batch_id)
    except Exception as e:
        print(f"Error in get_courses_with_faculty: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))
