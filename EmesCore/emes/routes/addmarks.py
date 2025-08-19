from typing import Optional
from fastapi import APIRouter, HTTPException, Query, status
from emes.schemas.addmarks import MarksCreate
from emes.services.AddMarks_services import add_marks_mgr
import logging
import traceback
from pydantic import BaseModel
from bson import ObjectId

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Router setup
router = APIRouter()


# ------------------ Create Marks ------------------
@router.post("/create/", status_code=status.HTTP_200_OK)
async def create_marks(marks: MarksCreate):
    """
    Create new marks for a student.
    """
    try:
        logger.info("Received mark data: %s", marks.dict())
        await add_marks_mgr.initialize()

        result = await add_marks_mgr.add_marks_from_form(marks.dict())
        logger.info("Marks added successfully: %s", result)

        return {"message": "Marks added successfully", "data": result}

    except HTTPException as http_exc:
        logger.warning("HTTP Exception: %s", http_exc.detail)
        raise http_exc

    except Exception as e:
        logger.error("Unexpected error adding marks: %s", e)
        traceback.print_exc()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="An unexpected error occurred while adding marks."
        )


# ------------------ Get Marks ------------------
@router.get("/get/", status_code=status.HTTP_200_OK)
async def get_marks(
    student_id: Optional[str] = Query(None),
    batch_id: Optional[str] = Query(None),
    semester: Optional[int] = Query(None),
    course_id: Optional[str] = Query(None),
    faculty_id: Optional[str] = Query(None),
):
    """
    Fetch marks with optional filters.
    """
    try:
        await add_marks_mgr.initialize()

        filters = {
            "student_id": student_id,
            "batch_id": batch_id,
            "semester": semester,
            "course_id": course_id,
            "faculty_id": faculty_id,
        }
        filters = {k: v for k, v in filters.items() if v is not None}

        logger.info("Fetching marks with filters: %s", filters)
        result = await add_marks_mgr.get_marks(filters)

        logger.info("✅ Marks fetched successfully, count: %d", len(result))
        return {"message": "Marks fetched successfully", "data": result}

    except HTTPException as http_exc:
        logger.warning("⚠️ HTTP Exception: %s", http_exc.detail)
        raise http_exc

    except Exception as e:
        logger.error("Unexpected error fetching marks: %s", e)
        traceback.print_exc()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="An unexpected error occurred while fetching marks."
        )


# ------------------ Update Marks ------------------
class MarksUpdate(BaseModel):
    first_internal: Optional[int] = None
    second_internal: Optional[int] = None
    assignment1: Optional[int] = None
    assignment2: Optional[int] = None
    class_performance: Optional[int] = None


@router.put("/update/{mark_id}/", status_code=status.HTTP_200_OK)
async def update_marks(mark_id: str, marks: MarksUpdate):
    """
    Update an existing mark document by its ID.
    """
    try:
        await add_marks_mgr.initialize()

        update_data = {k: v for k, v in marks.dict().items() if v is not None}
        if not update_data:
            raise HTTPException(status_code=400, detail="No fields to update provided")

        result = await add_marks_mgr.mark_collection.update_one(
            {"_id": ObjectId(mark_id)},
            {"$set": update_data}
        )

        if result.modified_count == 0:
            raise HTTPException(
                status_code=404,
                detail="Mark not found or no changes made"
            )

        logger.info("✅ Marks updated successfully for ID: %s", mark_id)
        return {"message": "Marks updated successfully", "updated_id": mark_id}

    except HTTPException as http_exc:
        logger.warning("⚠️ HTTP Exception: %s", http_exc.detail)
        raise http_exc

    except Exception as e:
        logger.error("Unexpected error updating marks: %s", e)
        traceback.print_exc()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="An unexpected error occurred while updating marks."
        )


# 19 Aug

# ------------------ Delete Marks ------------------
@router.delete("/delete/{mark_id}/", status_code=status.HTTP_200_OK)
async def delete_marks(mark_id: str):
    """
    Delete a mark document by its ID.
    """
    try:
        await add_marks_mgr.initialize()

        result = await add_marks_mgr.mark_collection.delete_one({"_id": ObjectId(mark_id)})

        if result.deleted_count == 0:
            raise HTTPException(status_code=404, detail="Mark not found")

        logger.info("🗑️ Marks deleted successfully for ID: %s", mark_id)
        return {"message": "Marks deleted successfully", "deleted_id": mark_id}

    except HTTPException as http_exc:
        logger.warning("⚠️ HTTP Exception: %s", http_exc.detail)
        raise http_exc

    except Exception as e:
        logger.error("Unexpected error deleting marks: %s", e)
        traceback.print_exc()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="An unexpected error occurred while deleting marks."
        )
