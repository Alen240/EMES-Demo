from fastapi import APIRouter, HTTPException, status, Depends
from emes.schemas.faculty import Faculty
from emes.services.faculty_services import faculty_mgr
from emes.auth.auth import get_current_user  # Ensure this path is correct!
import logging

router = APIRouter()
logging.basicConfig(level=logging.DEBUG)

@router.get("/faculty/courses", tags=["faculty"])
async def get_faculty_courses(
    current_user: Faculty = Depends(get_current_user)
):
    try:
        logging.debug(f"Authenticated user: {current_user}")

        if not current_user or not hasattr(current_user, "id"):
            logging.error("Unauthorized access: No faculty ID found")
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Unauthorized access."
            )

        logging.debug(f"Fetching courses for faculty ID: {current_user.id}")
        courses = await faculty_mgr.get_faculty_assigned_courses(current_user.id)

        if not courses:
            logging.warning(f"No assigned courses found for faculty ID: {current_user.id}")
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="No assigned courses found."
            )

        logging.debug(f"Assigned courses retrieved: {courses}")
        return {"courses": courses}

    except Exception as e:
        logging.error(f"Error retrieving courses: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))
