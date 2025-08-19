from typing import Literal, Optional
from pydantic import BaseModel
from bson import ObjectId
from emes.schemas.users import PyObjectId

class Batch(BaseModel):
    batch_name: str
    faculty_in_charge: str
    program_id: Optional[str] = None
    start_date: Optional[str] = None
    end_date: Optional[str] = None
    status: Literal["Active", "Inactive"] = "Active"

    class Config:
        json_encoders = {
            ObjectId: str
        }
