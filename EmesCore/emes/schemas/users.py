from datetime import date
from typing import Annotated, Literal, Optional
from pydantic import BaseModel, EmailStr, constr
from bson import ObjectId


class PyObjectId(ObjectId):
    @classmethod
    def __get_validators__(cls):
        yield cls.validate

    @classmethod
    def validate(cls, v):
        if not isinstance(v, ObjectId):
            raise ValueError("Invalid ObjectId")
        return str(v)


class Student(BaseModel):
    user_id: Optional[str] = None
    first_name: str
    middle_name: Optional[str] = None
    last_name: Optional[str] = None
    email: EmailStr
    phone_no: Annotated[str, constr(min_length=10, max_length=10)]
    gender: Optional[Literal["Male", "Female", "Others"]] = None
    dob: Optional[str] = None
    adm_no: str
    reg_no: Optional[str] = None
    batch_id: Optional[str] = None
    program_id: str
    join_date: Optional[str] = None
    end_date: Optional[str] = None
    status: Literal["Active", "Discontinued", "Completed"] = "Active"

    class Config:
        json_encoders = {
            ObjectId: str
        }


class Faculty(BaseModel):
    user_id: Optional[str] = None
    first_name: str
    middle_name: Optional[str] = None
    last_name: Optional[str] = None
    email: str
    phone_no: Annotated[str, constr(min_length=10, max_length=10)]
    gender: Optional[Literal["Male", "Female", "Others"]] = None
    dob: Optional[date] = None
    program_id: str
    join_date: Optional[date] = None
    end_date: Optional[date] = None
    status: Literal["Active", "Resigned"] = "Active"

    class Config:
        json_encoders = {
            ObjectId: str
        }


class User(BaseModel):
    first_name: str
    middle_name: Optional[str] = None
    last_name: Optional[str] = None
    email: str
    role: Literal["Admin", "Faculty", "Student"]
    status: Literal["Active", "Inactive"]

    class Config:
        json_encoders = {
            ObjectId: str
        }
