# from pydantic import BaseModel
# from typing import Optional
# from enum import Enum
# from bson import ObjectId

# class MarkTypeEnum(str, Enum):
#     first_internal = "first_internal"
#     second_internal = "second_internal"
#     assignment1 = "assignment1"
#     assignment2 = "assignment2"
#     class_performance = "class_performance"

# class MarksCreate(BaseModel):
#     student_id: str
#     course_id: str
#     batch_id: str
#     semester: int
#     faculty_id: Optional[str] = None
#     mark_type: MarkTypeEnum

#     # Include all optional fields
#     first_internal_mark: Optional[float] = None
#     second_internal: Optional[float] = None
#     assignment1_mark: Optional[float] = None
#     assignment2_mark: Optional[float] = None
#     class_performance: Optional[float] = None

#     class Config:
#         json_encoders = {
#             ObjectId: str
#         }

#Today 4 Aug

# from pydantic import BaseModel
# from typing import Optional
# from enum import Enum
# from bson import ObjectId

# class MarkTypeEnum(str, Enum):
#     first_internal = "first_internal"
#     second_internal = "second_internal"
#     assignment1 = "assignment1"
#     assignment2 = "assignment2"
#     class_performance = "class_performance"

# class MarksCreate(BaseModel):
#     student_id: str
#     batch_id: str
#     semester: int
#     faculty_id: Optional[str] = None
#     mark_type: MarkTypeEnum

#     first_internal_mark: Optional[float] = None
#     second_internal: Optional[float] = None
#     assignment1_mark: Optional[float] = None
#     assignment2_mark: Optional[float] = None
#     class_performance: Optional[float] = None

#     class Config:
#         json_encoders = {
#             ObjectId: str
#         }



#NOWW BEING


# from pydantic import BaseModel
# from typing import Optional
# from enum import Enum
# from bson import ObjectId

# class MarkTypeEnum(str, Enum):
#     first_internal = "first_internal"
#     second_internal = "second_internal"
#     assignment1 = "assignment1"
#     assignment2 = "assignment2"
#     class_performance = "class_performance"

# class MarksCreate(BaseModel):
#     student_id: str
#     course_id: Optional[str]
#     batch_id: str
#     semester: int
#     faculty_id: Optional[str] = None
#     mark_type: MarkTypeEnum  # ✅ Will now resolve to plain string

#     first_internal_mark: Optional[float] = None
#     second_internal: Optional[float] = None
#     assignment1_mark: Optional[float] = None
#     assignment2_mark: Optional[float] = None
#     class_performance: Optional[float] = None

#     class Config:
#         use_enum_values = True   # ✅ Ensures mark_type is a string
#         json_encoders = {
#             ObjectId: str
#         }








# 3 am Today


from pydantic import BaseModel
from typing import Optional
from enum import Enum
from bson import ObjectId


# Enum for mark types
class MarkTypeEnum(str, Enum):
    first_internal = "first_internal"
    second_internal = "second_internal"
    assignment1 = "assignment1"
    assignment2 = "assignment2"
    class_performance = "class_performance"


class MarksCreate(BaseModel):
    student_id: str
    course_id: Optional[str] = None
    batch_id: str
    semester: int
    faculty_id: Optional[str] = None
    mark_type: MarkTypeEnum  # Will be serialized as a string

    # Marks (all optional)
    first_internal_mark: Optional[float] = None
    second_internal: Optional[float] = None
    assignment1_mark: Optional[float] = None
    assignment2_mark: Optional[float] = None
    class_performance: Optional[float] = None

    class Config:
        # Convert Enum to string automatically
        use_enum_values = True
        # Serialize ObjectId to string
        json_encoders = {ObjectId: str}
