from typing import Optional
from pydantic import BaseModel
from bson import ObjectId


class CourseAssignment(BaseModel):
    course_id: str
    batch_id: Optional[str] = None
    faculty_id: str

    class Config:
        json_encoders = {
            ObjectId: str
        }
