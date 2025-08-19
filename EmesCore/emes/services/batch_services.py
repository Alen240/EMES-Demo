from datetime import datetime
from fastapi import HTTPException, status
from fastapi.encoders import jsonable_encoder  # Added for proper serialization
from emes.db.database import DatabaseConnection
from emes.schemas.batch import Batch
from emes.services.program_services import program_mgr
from emes.services.faculty_services import faculty_mgr
from bson import ObjectId
import logging

# Logger setup
logging.basicConfig(level=logging.ERROR)
logger = logging.getLogger(__name__)

class BatchMgr:
    def __init__(self):
        self.db = None
        self.batch_collection = None

    async def initialize(self):
        """ Initialize the database and batch collection """
        try:
            self.db = DatabaseConnection()
            self.batch_collection = await self.db.get_collection("batches")
            
            if self.batch_collection is None:
                raise HTTPException(
                    status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, 
                    detail="Failed to connect to the batch collection."
                )
        except Exception as e:
            logger.error(f"Error initializing batch collection: {str(e)}")
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, 
                detail="Database initialization failed."
            )

    async def create_batch_in_db(self, batch: Batch):
        """ Create a batch in the database """
        if self.batch_collection is None:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, 
                detail="Database not initialized."
            )

        try:
            batch_data = batch.dict(exclude_none=True)
            batch_data["created_at"] = datetime.utcnow()
            batch_data["updated_at"] = datetime.utcnow()

            # Convert faculty_in_charge to ObjectId if valid
            

            result = await self.batch_collection.insert_one(batch_data)

            if not result.inserted_id:
                raise HTTPException(
                    status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                    detail="Failed to insert batch into the database."
                )

            return {"message": "Batch created successfully", "batch_id": str(result.inserted_id)}

        except Exception as e:
            logger.error(f"Error creating batch: {str(e)}")
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, 
                detail=f"Error occurred while creating the batch: {str(e)}"
            )

    async def get_all_batches(self):
        """ Retrieve all batches from the database """

        if self.batch_collection is None:
            logger.error("Batch collection is not initialized")
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, 
                detail="Database not initialized."
            )

        try:
            
            batches = await self.batch_collection.find().to_list(length=None)
            
        
            if not batches:
                raise HTTPException(
                    status_code=status.HTTP_404_NOT_FOUND,
                    detail="No batches found"
                )

            # Convert ObjectId to string
            for batch in batches:
                batch["_id"] = str(batch["_id"])
                program=None
                program = await program_mgr.get_program_by_id(batch["program_id"])
                batch["program"] = program
                faculty=None
                faculty=await faculty_mgr.get_faculty_by_id(batch["faculty_in_charge"])
                batch["faculty"] = faculty

            return batches  # Ensure serialization compatibility

        except Exception as e:
            logger.error(f"Error retrieving batches: {str(e)}")
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, 
                detail=f"Error retrieving batch data: {str(e)}"
            )
    async def delete_batch_in_db(self, batch_id: str):
        """Delete a batch from the database by ID."""
        if self.batch_collection is None:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Database not initialized."
            )
        try:
            batch_object_id = ObjectId(batch_id)
            result = await self.batch_collection.delete_one({"_id": batch_object_id})
            if not result or getattr(result, "deleted_count", 0) == 0:
                raise HTTPException(
                    status_code=status.HTTP_404_NOT_FOUND,
                    detail="Batch not found"
                )
            return result
        except Exception as e:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Database error: " + str(e)
            )
    async def update_batch_in_db(self, batch_id: str, batch_data):
        """Update a batch's details in the database."""
        if self.batch_collection is None:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Database not initialized."
            )
        try:
            batch_object_id = ObjectId(batch_id)
        except Exception:
            raise HTTPException(status_code=400, detail="Invalid batch ID format")

        updated_data = batch_data.dict(exclude_unset=True)
        updated_data["updated_at"] = datetime.now()
        
        result = await self.batch_collection.update_one(
            {"_id": batch_object_id}, {"$set": updated_data}
        )

        if not result or getattr(result, "matched_count", 0) == 0:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Batch not found"
            )
        return result
    async def get_batch_by_id(self, batch_id: str):
        """ Retrieve a batch by ID """
        if self.batch_collection is None:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, 
                detail="Database not initialized."
            )

        try:
            batch_object_id = ObjectId(batch_id)
            batch = await self.batch_collection.find_one({"_id": batch_object_id})

            if not batch:
                raise HTTPException(
                    status_code=status.HTTP_404_NOT_FOUND, 
                    detail="Batch not found."
                )

            # Convert ObjectId to string
            batch["_id"] = str(batch["_id"])
            return batch  # Ensure serialization compatibility

        except Exception as e:
            logger.error(f"Error retrieving batch by ID: {str(e)}")
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, 
                detail=f"Error retrieving batch data: {str(e)}"
            )
batch_mgr = BatchMgr()




