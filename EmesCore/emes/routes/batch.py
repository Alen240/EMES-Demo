from fastapi import APIRouter, HTTPException, status
from emes.schemas.batch import Batch
from emes.services.batch_services import batch_mgr
from emes.services.faculty_services import faculty_mgr  
from bson import ObjectId  
import logging

# Setup logging
logger = logging.getLogger(__name__)

# Initialize the API router
router = APIRouter()

@router.post("/create/")
async def create_batch(batch: Batch):
    try:
        print(f"Received faculty_in_charge: {batch.faculty_in_charge}")

        # Ensure faculty_in_charge is valid
        if batch.faculty_in_charge:
            faculty_id = str(batch.faculty_in_charge).strip()

            # Validate if it's a 24-character hexadecimal ObjectId
            

            faculty = await faculty_mgr.get_faculty_by_id(faculty_id)
            if not faculty:
                raise HTTPException(
                    status_code=status.HTTP_404_NOT_FOUND,
                    detail=f"Faculty with ID {faculty.user_id} not found"
                )

           

        result = await batch_mgr.create_batch_in_db(batch)

        if not result.get("batch_id"):
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Failed to create batch in the database."
            )

        return {"message": "Batch Created Successfully", "batch_id": result["batch_id"]}

    except HTTPException as http_error:
        raise http_error  
    except Exception as e:
        logger.error(f"Unexpected error creating batch: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"An error occurred while creating the batch: {str(e)}"
        )

@router.get("/")
async def get_batches():
    try:
        batch_data = await batch_mgr.get_all_batches()
        
        if not batch_data:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="No batches found"
            )

        return batch_data  # ✅ Ensure JSON response
    
    except HTTPException as e:
        logger.error(f"HTTP Exception: {e.detail}")
        raise e  # Re-raise FastAPI exceptions properly
    
    except Exception as e:
        logger.error(f"Unexpected error fetching batches: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Server error: {str(e)}"
        )


@router.delete("/{batch_id}/")
async def delete_batch(batch_id: str):
    try:
        result = await batch_mgr.delete_batch_in_db(batch_id)
        if not result or getattr(result, "deleted_count", 0) == 0:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Batch not found",
            )
        return {"message": "Batch Deleted Successfully"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    
@router.put("/{batch_id}/")
async def update_batch(batch_id: str, batch: Batch):
    try:
        result = await batch_mgr.update_batch_in_db(batch_id, batch)
        if not result or getattr(result, "matched_count", 0) == 0:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Batch not found",
            )
        return {"message": "Batch Updated Successfully"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    
