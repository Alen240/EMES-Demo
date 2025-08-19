from datetime import datetime
from fastapi import HTTPException, status
from emes.db.database import DatabaseConnection


class MappingMgr:
    def __init__(self):
        self.db = None
        self.course_assignment = None
        self.course_assignment_history = None
    
    async def initialize(self):
        self.db = DatabaseConnection()
        self.course_assignment = await self.db.get_collection("course_assignment")
        self.course_assignment_history = await self.db.get_collection("course_assignment_history")
        
    async def add_course_assignment(self, assignment_data):
        if self.course_assignment is None:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="Collection not initialized.")
        
        try:
            data = assignment_data.dict(exclude_none=True)
            data["assigned_date"] = datetime.now()
            result = await self.course_assignment.insert_one(data)
            if not result.inserted_id:
                raise HTTPException(
                    status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                    detail="Failed to insert course assignment into the database",
                )
            return result
        except Exception as e:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="Database error: " + str(e))
    
    async def save_course_assignment(self, assignment_data: dict):
        if self.course_assignment_history is None:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="Collection not initialized.")
        try:
            result = await self.course_assignment_history.insert_one(assignment_data)
            return result
        except Exception as e:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="Database error: " + str(e))

    async def get_course_assignments(self,faculty_id:str):
        if self.course_assignment is None:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="Collection not initialized.")
        
        try:
            assignments = await self.course_assignment.find({"faculty_id": faculty_id}).to_list(length=1000)
            return assignments
        except Exception as e:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="Database error: " + str(e))
    

mapping_mgr = MappingMgr()