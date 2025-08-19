from typing import List
from pydantic import BaseModel
from bson import ObjectId
from emes.schemas.users import PyObjectId

class QuestionPaper(BaseModel):
    semester: str
    course: str
    module: str
    marks: int
    questions: List[str]  # Updated to store a list of questions (group of words)

    class Config:
        json_encoders = {
            ObjectId: str
        }
