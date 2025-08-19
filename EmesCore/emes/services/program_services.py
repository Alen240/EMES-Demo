from datetime import datetime
from fastapi import HTTPException, status
from emes.db.database import DatabaseConnection
from emes.schemas.program import Program
from bson import ObjectId


class ProgramMgr:
    def __init__(self):
        self.db = None
        self.program_collection = None

    async def initialize(self):
        self.db = DatabaseConnection()
        self.program_collection = await self.db.get_collection("programs")

    async def add_program_to_db(self, program: Program):
        if self.program_collection is None:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="Database not initialized.")
        try:
            program_data = program.dict()
            program_data["created_at"] = datetime.now()
            program_data["updated_at"] = datetime.now()
            result = await self.program_collection.insert_one(program_data)
            return result
        except Exception as e:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="Database error: " + str(e))

    async def check_program_exists(self, program_id: str):
        if self.program_collection is None:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="Database not initialized.")
        try:
            program_object_id = ObjectId(program_id)
            existing_program = await self.program_collection.find_one({"_id": program_object_id})
            return existing_program
        except Exception as e:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="Database error: " + str(e))

    async def update_program_in_db(self, program_id: str, program: Program):
        if self.program_collection is None:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="Database not initialized.")

        try:
            existing_program = await self.check_program_exists(program_id)
            if not existing_program:
                raise HTTPException(
                    status_code=status.HTTP_404_NOT_FOUND, detail="Program not found")

            program_data = program.dict()
            program_data["updated_at"] = datetime.now()
            result = await self.program_collection.update_one(
                {"_id": ObjectId(program_id)},
                {"$set": program_data}
            )

            return result
        except Exception as e:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="Database error: " + str(e))

    async def get_all_programs(self):
        if self.program_collection is None:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="Database not initialized.")

        try:
            program_cursor = self.program_collection.find()
            program_data = []
            async for program in program_cursor:
                program["_id"] = str(program["_id"])
                program_data.append(program)
            return program_data
        except Exception as e:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="Database error: " + str(e))

    async def get_program_by_id(self, program_id: str):
        if self.program_collection is None:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="Database not initialized.")
        try:
            
            program = await self.program_collection.find_one({"_id": ObjectId(program_id)})
            program["_id"] = str(program["_id"])
            return program
        except Exception as e:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="Database error: " + str(e))

    async def delete_program_in_db(self, program_id: str):
        if self.program_collection is None:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="Database not initialized.")

        try:
            program_object_id = ObjectId(program_id)
            result = await self.program_collection.delete_one({"_id": program_object_id})
            return result
        except Exception as e:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="Database error: " + str(e))


program_mgr = ProgramMgr()
