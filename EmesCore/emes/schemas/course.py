from typing import Optional
from pydantic import BaseModel
from bson import ObjectId
from emes.schemas.users import PyObjectId


class Course(BaseModel):
    course_code: str
    course_name: str
    semester: int
    program_id: Optional[str] = None

    class Config:
        json_encoders = {
            ObjectId: str
        }
