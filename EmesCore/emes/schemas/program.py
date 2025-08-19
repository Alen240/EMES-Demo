from typing import Optional
from pydantic import BaseModel
from bson import ObjectId
from emes.schemas.users import PyObjectId


class Program(BaseModel):
    program_name: str

    class Config:
        json_encoders = {
            ObjectId: str
        }
