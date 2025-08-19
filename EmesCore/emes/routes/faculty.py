
# from fastapi import APIRouter, HTTPException, status
# from emes.schemas.users import Faculty
# from emes.services.faculty_services import faculty_mgr

# router = APIRouter()

# @router.post("/create/")
# async def create_faculty(faculty: Faculty):
#     try:
#         result = await faculty_mgr.add_faculty_to_db(faculty)
#         if "faculty_id" not in result:
#             raise HTTPException(
#                 status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
#                 detail="Failed to insert faculty into the database",
#             )
#         return {"message": "Faculty Added Successfully"}
#     except Exception as e:
#         raise e

# @router.get("/")
# async def get_faculties():
#     try:
#         faculty_data = await faculty_mgr.get_all_faculties()
#         return faculty_data
#     except Exception as e:
#         raise e

# @router.put("/{faculty_id}/")
# async def update_faculty(faculty_id: str, faculty: Faculty):
#     try:
#         result = await faculty_mgr.update_faculty(faculty_id, faculty.dict())
#         if result.get("message") != "Faculty updated successfully":
#             raise HTTPException(
#                 status_code=status.HTTP_404_NOT_FOUND,
#                 detail="Faculty not found",
#             )
#         return {"message": "Faculty Updated Successfully"}
#     except Exception as e:
#         raise e

# @router.delete("/{faculty_id}/")
# async def delete_faculty(faculty_id: str):
#     try:
#         result = await faculty_mgr.delete_faculty(faculty_id)
#         if result.get("message") != "Faculty deleted successfully":
#             raise HTTPException(
#                 status_code=status.HTTP_404_NOT_FOUND,
#                 detail="Faculty not found",
#             )
#         return {"message": "Faculty Deleted Successfully"}
#     except Exception as e:
#         raise e

# @router.get("/{faculty_id}/")
# async def get_faculty_by_id(faculty_id: str):
#     try:
#         faculty_data = await faculty_mgr.get_faculty_by_id(faculty_id)
#         return faculty_data
#     except Exception as e:
#         raise e
    

    
#TODAY AUG 4



from fastapi import APIRouter, HTTPException, status
from emes.schemas.users import Faculty

router = APIRouter()

@router.post("/create/")
async def create_faculty(faculty: Faculty):
    try:
        from emes.services.faculty_services import faculty_mgr  # Lazy import
        result = await faculty_mgr.add_faculty_to_db(faculty)
        if "faculty_id" not in result:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Failed to insert faculty into the database",
            )
        return {"message": "Faculty Added Successfully"}
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Unexpected error: {str(e)}"
        )

@router.get("/")
async def get_faculties():
    try:
        from emes.services.faculty_services import faculty_mgr
        faculty_data = await faculty_mgr.get_all_faculties()
        return faculty_data
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Unexpected error: {str(e)}"
        )

@router.put("/{faculty_id}/")
async def update_faculty(faculty_id: str, faculty: Faculty):
    try:
        from emes.services.faculty_services import faculty_mgr
        result = await faculty_mgr.update_faculty(faculty_id, faculty.dict())
        if result.get("message") != "Faculty updated successfully":
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Faculty not found"
            )
        return {"message": "Faculty Updated Successfully"}
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Unexpected error: {str(e)}"
        )

@router.delete("/{faculty_id}/")
async def delete_faculty(faculty_id: str):
    try:
        from emes.services.faculty_services import faculty_mgr
        result = await faculty_mgr.delete_faculty(faculty_id)
        if result.get("message") != "Faculty deleted successfully":
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Faculty not found"
            )
        return {"message": "Faculty Deleted Successfully"}
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Unexpected error: {str(e)}"
        )

@router.get("/{faculty_id}/")
async def get_faculty_by_id(faculty_id: str):
    try:
        from emes.services.faculty_services import faculty_mgr
        faculty_data = await faculty_mgr.get_faculty_by_id(faculty_id)
        if not faculty_data:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Faculty not found"
            )
        return faculty_data
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Unexpected error: {str(e)}"
        )

@router.get("/{faculty_id}/course/")
async def get_course_for_faculty(faculty_id: str, batch_id: str, semester: int):
    try:
        from emes.services.faculty_services import faculty_mgr
        course = await faculty_mgr.get_course_by_faculty_batch_semester(faculty_id, batch_id, semester)
        if not course:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="No course assigned for this faculty, batch, and semester"
            )
        return {
            "course_id": course.get("course_id"),
            "batch_id": course.get("batch_id"),
            "semester": course.get("semester"),
        }
    except HTTPException as e:
        raise e
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Unexpected error: {str(e)}"
        )
