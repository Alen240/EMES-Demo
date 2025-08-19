from typing import Optional
from click import option
from pydantic import BaseModel
from bson import ObjectId
from emes.schemas.users import PyObjectId

class StudentMarks(BaseModel):
    student_id: str
    roll_no: str
    course_id: str
    first_internal_mark: Optional[float] = None
    assignment1_mark: Optional[float] = None
    second_internal: Optional[float] = None
    assignment2: Optional[float] = None
    class_performance: Optional[float] = None
    
    class Config:
        json_encoders = {
            ObjectId: str
        }
