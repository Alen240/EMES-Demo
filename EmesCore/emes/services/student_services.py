# from datetime import datetime
# from emes.db.database import DatabaseConnection
# from fastapi import HTTPException, status
# from emes.schemas.users import Student, User
# from emes.services.user_services import user_mgr
# from emes.services.program_services import program_mgr
# from emes.services.batch_services import batch_mgr
# import logging

# # Set up logging configuration (for better logging practice)
# logging.basicConfig(level=logging.INFO)
# logger = logging.getLogger(__name__)

# class StudentMgr:
#     def __init__(self) -> None:
#         self.db = None
#         self.student_collection = None

#     # Initialize database connection and student collection
#     async def initialize(self):
#         try:
#             self.db = DatabaseConnection()
#             self.student_collection = await self.db.get_collection("students")
#             logger.info("Database initialized and student collection set.")
#         except Exception as e:
#             logger.error(f"Error while initializing database: {str(e)}")
#             raise HTTPException(
#                 status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, 
#                 detail="Database connection error"
#             )

#     # Add student to the database
#     async def add_student_to_db(self, student: Student):
#         if self.student_collection is None:
#             logger.error("Database collection is not initialized.")
#             raise HTTPException(
#                 status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, 
#                 detail="Database not initialized."
#             )

#         try:
#             # Checking if the email already exists
#             logger.info(f"Checking if email already exists for: {student.email}")
#             existing_user = await self.check_email_exists(student.email)  # Call to check_email_exists
#             if existing_user:
#                 logger.warning(f"Email already registered: {student.email}")
#                 raise HTTPException(
#                     status_code=status.HTTP_409_CONFLICT, 
#                     detail="Email already registered"
#                 )

#             student_data = student.dict(exclude_none=True)
#             student_user: User = User(
#                 first_name=student.first_name,
#                 middle_name=student.middle_name if student.middle_name else None,
#                 last_name=student.last_name if student.last_name else None,
#                 email=student.email,
#                 role="Student",
#                 status="Inactive"
#             )

#             # Inserting the user
#             logger.info(f"Adding user {student.first_name} {student.last_name} to DB.")
#             user_result = await user_mgr.add_user_to_db(student_user)
#             if not user_result.inserted_id:
#                 logger.error("Failed to insert user into the database.")
#                 raise HTTPException(
#                     status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
#                     detail="Failed to insert user into the database",
#                 )

#             student_data["user_id"] = str(user_result.inserted_id)
#             student_data["created_at"] = datetime.utcnow()
#             student_data["updated_at"] = datetime.utcnow()

#             # Inserting the student
#             logger.info(f"Inserting student data for: {student.first_name} {student.last_name}")
#             result = await self.student_collection.insert_one(student_data)

#             # Check and log the InsertOneResult object correctly
#             logger.debug(f"InsertOneResult: {result}")  # This should log the InsertOneResult object

#             if result and hasattr(result, 'inserted_id') and result.inserted_id:
#                 logger.info(f"Student added successfully with ID: {result.inserted_id}")
#                 return {"inserted_id": str(result.inserted_id)}  # Return success response with inserted ID
#             else:
#                 # Log the actual result in case of failure
#                 logger.error(f"Failed to insert student into the database. InsertOneResult: {result}")
#                 raise HTTPException(
#                     status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
#                     detail="Failed to insert student into the database"
#                 )

#         except Exception as e:
#             logger.error(f"Error while adding student: {str(e)}")  # Log the exception for debugging
#             raise HTTPException(
#                 status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
#                 detail=f"Error while adding student: {str(e)}"
#             )

#     # Check if email already exists in the database
#     async def check_email_exists(self, email: str):
#         if self.student_collection is None:
#             raise HTTPException(
#                 status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="Database not initialized."
#             )
#         try:
#             logger.info(f"Checking if email exists: {email}")
#             existing_data = await self.student_collection.find_one({'email': email})
#             if existing_data:
#                 logger.warning(f"Found existing email in the database: {email}")
#             else:
#                 logger.info(f"No existing email found for: {email}")
#             return existing_data
#         except Exception as e:
#             logger.error(f"Error occurred while checking email: {str(e)}")  # Log error if any
#             raise HTTPException(
#                 status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
#                 detail=f"Error occurred while checking email: {str(e)}"
#             )

#     # Fetch all students from the database with pagination (skip, limit)
#     async def get_all_students(self, skip: int = 0, limit: int = 10):
#         if self.student_collection is None:
#             logger.error("Database collection is not initialized.")
#             raise HTTPException(
#                 status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="Database not initialized."
#             )

#         try:
#             student = self.student_collection.find().to_list(length=None)
#             student_data = []
#             async for student in student:
#                 student["_id"] = str(student["_id"])  # Convert MongoDB ObjectId to string
#                 # Fetch program information related to student (if any)
#                 program=None
#                 program = await program_mgr.get_program_by_id(student["program_id"])
#                 student["program"] = program
#                 program = await program_mgr.get_program_by_id(student.get("program_id"))
#                 if program:
#                     student["program"] = program
#                 batch=None
#                 batch=await batch_mgr.get_batch_by_id(student("batch_id"))
#                 if batch:
#                     batch["_id"] = str(batch["_id"])
#                 batch["program"] = program
#                 # if batch:
#                 #     student["batch"] = batch
#                 # student_data.append(student)
                
#             print(student_data)  # Debugging print
#             return student_data
#         except Exception as e:
#             logger.error(f"Error while retrieving students: {str(e)}")
#             raise HTTPException(
#                 status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
#                 detail=f"Error while retrieving students: {str(e)}"
#             )
# student_mgr = StudentMgr()


# from datetime import datetime
# from emes.db.database import DatabaseConnection
# from fastapi import HTTPException, status
# from emes.schemas.users import Student, User
# from emes.services.user_services import user_mgr
# from emes.services.program_services import program_mgr
# from emes.services.batch_services import batch_mgr
# import logging

# # Set up logging configuration (for better logging practice)
# logging.basicConfig(level=logging.INFO)
# logger = logging.getLogger(__name__)

# class StudentMgr:
#     def __init__(self) -> None:
#         self.db = None
#         self.student_collection = None

#     # Initialize database connection and student collection
#     async def initialize(self):
#         try:
#             self.db = DatabaseConnection()
#             self.student_collection = await self.db.get_collection("students")
#             logger.info("Database initialized and student collection set.")
#         except Exception as e:
#             logger.error(f"Error while initializing database: {str(e)}")
#             raise HTTPException(
#                 status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, 
#                 detail="Database connection error"
#             )

#     # Add student to the database
#     async def add_student_to_db(self, student: Student):
#         if self.student_collection is None:
#             logger.error("Database collection is not initialized.")
#             raise HTTPException(
#                 status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, 
#                 detail="Database not initialized."
#             )

#         try:
#             # Checking if the email already exists
#             logger.info(f"Checking if email already exists for: {student.email}")
#             existing_user = await self.check_email_exists(student.email)
#             if existing_user:
#                 logger.warning(f"Email already registered: {student.email}")
#                 raise HTTPException(
#                     status_code=status.HTTP_409_CONFLICT, 
#                     detail="Email already registered"
#                 )

#             student_data = student.dict(exclude_none=True)
#             student_user = User(
#                 first_name=student.first_name,
#                 middle_name=student.middle_name,
#                 last_name=student.last_name,
#                 email=student.email,
#                 role="Student",
#                 status="Inactive"
#             )

#             # Inserting the user
#             logger.info(f"Adding user {student.first_name} {student.last_name} to DB.")
#             user_result = await user_mgr.add_user_to_db(student_user)
#             if not user_result.inserted_id:
#                 logger.error("Failed to insert user into the database.")
#                 raise HTTPException(
#                     status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
#                     detail="Failed to insert user into the database",
#                 )

#             student_data["user_id"] = str(user_result.inserted_id)
#             student_data["created_at"] = datetime.utcnow()
#             student_data["updated_at"] = datetime.utcnow()

#             # Inserting the student
#             logger.info(f"Inserting student data for: {student.first_name} {student.last_name}")
#             result = await self.student_collection.insert_one(student_data)

#             if result and result.inserted_id:
#                 logger.info(f"Student added successfully with ID: {result.inserted_id}")
#                 return {"inserted_id": str(result.inserted_id)}
#             else:
#                 logger.error(f"Failed to insert student into the database. InsertOneResult: {result}")
#                 raise HTTPException(
#                     status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
#                     detail="Failed to insert student into the database"
#                 )

#         except Exception as e:
#             logger.error(f"Error while adding student: {str(e)}")
#             raise HTTPException(
#                 status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
#                 detail=f"Error while adding student: {str(e)}"
#             )

#     # Check if email already exists in the database
#     async def check_email_exists(self, email: str):
#         if self.student_collection is None:
#             raise HTTPException(
#                 status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, 
#                 detail="Database not initialized."
#             )
#         try:
#             logger.info(f"Checking if email exists: {email}")
#             existing_data = await self.student_collection.find_one({'email': email})
#             return existing_data
#         except Exception as e:
#             logger.error(f"Error occurred while checking email: {str(e)}")
#             raise HTTPException(
#                 status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
#                 detail=f"Error occurred while checking email: {str(e)}"
#             )

#     # Fetch all students from the database with pagination (skip, limit)
#     async def get_all_students(self, skip: int = 0, limit: int = 10):
#         if self.student_collection is None:
#             logger.error("Database collection is not initialized.")
#             raise HTTPException(
#                 status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, 
#                 detail="Database not initialized."
#             )

#         try:
#             students = await self.student_collection.find().to_list(length=None)
#             student_data = []

#             for student in students:
#                 student["_id"] = str(student["_id"])  # Convert ObjectId to string

#                 # Fetch program information related to student (if any)
#                 program = await program_mgr.get_program_by_id(student.get("program_id"))
#                 if program:
#                     student["program"] = program

#                 # Fetch batch information related to student (if any)
#                 batch= None
#                 batch = await batch_mgr.get_batch_by_id(student.get("batch_id"))
#                 if batch:
#                     student["batch"] = batch  # Store batch details in student

#                 student_data.append(student)

#             return student_data

#         except Exception as e:
#             logger.error(f"Error while retrieving students: {str(e)}")
#             raise HTTPException(
#                 status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
#                 detail=f"Error while retrieving students: {str(e)}"
#             )

# # Initialize the student manager instance
# student_mgr = StudentMgr()



import pandas as pd
from datetime import datetime
from bson import ObjectId
from pydantic import ValidationError  # Import ObjectId for MongoDB ID handling
from emes.db.database import DatabaseConnection
from fastapi import HTTPException, status
from emes.schemas.users import Student, User
from emes.services.user_services import user_mgr
from emes.services.program_services import program_mgr
from emes.services.batch_services import batch_mgr
import logging

from emes.utils.utilities import PROGRESS_TRACKER

# Set up logging configuration (for better logging practice)
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class StudentMgr:
    def __init__(self) -> None:
        self.db = None
        self.student_collection = None

    # Initialize database connection and student collection
    async def initialize(self):
        try:
            self.db = DatabaseConnection()
            self.student_collection = await self.db.get_collection("students")
            logger.info("Database initialized and student collection set.")
        except Exception as e:
            logger.error(f"Error while initializing database: {str(e)}")
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, 
                detail="Database connection error"
            )

    # Add student to the database
    async def add_student_to_db(self, student: Student):
        if self.student_collection is None:
            logger.error("Database collection is not initialized.")
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, 
                detail="Database not initialized."
            )

        try:
            # Checking if the email already exists
            logger.info(f"Checking if email already exists for: {student.email}")
            existing_user = await self.check_email_exists(student.email)
            if existing_user:
                logger.warning(f"Email already registered: {student.email}")
                raise HTTPException(
                    status_code=status.HTTP_409_CONFLICT, 
                    detail="Email already registered"
                )

            student_data = student.dict(exclude_none=True)
            student_user = User(
                first_name=student.first_name,
                middle_name=student.middle_name,
                last_name=student.last_name,
                email=student.email,
                role="Student",
                status="Inactive"
            )

            # Inserting the user
            logger.info(f"Adding user {student.first_name} {student.last_name} to DB.")
            user_result = await user_mgr.add_user_to_db(student_user)
            if not user_result.inserted_id:
                logger.error("Failed to insert user into the database.")
                raise HTTPException(
                    status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                    detail="Failed to insert user into the database",
                )

            student_data["user_id"] = str(user_result.inserted_id)
            student_data["created_at"] = datetime.utcnow()
            student_data["updated_at"] = datetime.utcnow()

            # Inserting the student
            logger.info(f"Inserting student data for: {student.first_name} {student.last_name}")
            result = await self.student_collection.insert_one(student_data)

            if result and result.inserted_id:
                logger.info(f"Student added successfully with ID: {result.inserted_id}")
                return {"inserted_id": str(result.inserted_id)}
            else:
                logger.error(f"Failed to insert student into the database. InsertOneResult: {result}")
                raise HTTPException(
                    status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                    detail="Failed to insert student into the database"
                )

        except Exception as e:
            logger.error(f"Error while adding student: {str(e)}")
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail=f"Error while adding student: {str(e)}"
            )

    # Check if email already exists in the database
    async def check_email_exists(self, email: str):
        if self.student_collection is None:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, 
                detail="Database not initialized."
            )
        try:
            logger.info(f"Checking if email exists: {email}")
            existing_data = await self.student_collection.find_one({'email': email})
            return existing_data
        except Exception as e:
            logger.error(f"Error occurred while checking email: {str(e)}")
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail=f"Error occurred while checking email: {str(e)}"
            )

    # Fetch all students from the database with pagination (skip, limit)
    async def get_all_students(self, skip: int = 0, limit: int = 10):
        if self.student_collection is None:
            logger.error("Database collection is not initialized.")
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, 
                detail="Database not initialized."
            )

        try:
            students = await self.student_collection.find().to_list(length=None)
            student_data = []

            for student in students:
                student["_id"] = str(student["_id"])  # Convert ObjectId to string

                # Fetch program information related to student (if any)
                program = await program_mgr.get_program_by_id(student.get("program_id"))
                if program:
                    student["program"] = program

                # Fetch batch information related to student (if any)
                batch = None
                batch_id = student.get("batch_id")
                # print(f"Batch ID: {batch_id}")  # Debugging print

                if batch_id:
                    try:
                        batch = await batch_mgr.get_batch_by_id(ObjectId(batch_id))  # Convert batch_id to ObjectId
                    except Exception as e:
                        logger.error(f"Error retrieving batch by ID {batch_id}: {e}")
                        batch = None  # If there's an error, set batch to None

                if batch:
                    student["batch"] = batch  # Store batch details in student

                student_data.append(student)

            return student_data

        except Exception as e:
            logger.error(f"Error while retrieving students: {str(e)}")
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail=f"Error while retrieving students: {str(e)}"
            )
            
            
    async def process_student_csv(self, file_path: str, task_id: str):
        try:
            df = pd.read_csv(file_path, dtype={
                             "phone_no": str, "adm_year": str})
            total_rows = len(df)
            PROGRESS_TRACKER[task_id]["total"] = total_rows
            program_map = {
                p["program_name"]: p["_id"] for p in await program_mgr.get_all_programs()
            }
            batch_map = {
                b["batch_name"]: b["_id"] for b in await batch_mgr.get_all_batches()
            }
            errors = []

            for i, (_, row) in enumerate(df.iterrows()):
                raw = row.to_dict()

                pname = raw.get("program_id")
                if not pname or pname not in program_map:
                    errors.append({**raw, "error": "Invalid program name"})
                    continue
                raw["program_id"] = program_map[pname]

                bname = raw.get("batch_id")
                if bname:
                    if bname not in batch_map:
                        errors.append({**raw, "error": "Invalid batch name"})
                        continue
                    raw["batch_id"] = batch_map[bname]

                try:
                    student = Student(**raw)
                    await self.add_student_to_db(student)
                    PROGRESS_TRACKER[task_id]["successfull"] += 1
                except ValidationError as ve:
                    err_msg = "; ".join(
                        [f"{e['loc'][0]}: {e['msg']}" for e in ve.errors()])
                    errors.append({**raw, "error": err_msg})
                except Exception as db_ex:
                    errors.append({**raw, "error": str(db_ex)})

                PROGRESS_TRACKER[task_id]["processed"] = i + 1
                PROGRESS_TRACKER[task_id]["progress"] = int(
                    ((i + 1) / total_rows) * 100)

            if errors:
                error_path = file_path.replace(".csv", "_errors.csv")
                pd.DataFrame(errors).to_csv(error_path, index=False)
                PROGRESS_TRACKER[task_id]["error_file"] = error_path
                PROGRESS_TRACKER[task_id]["failed"] = len(errors)

            PROGRESS_TRACKER[task_id]["status"] = "completed"
            # app_logger.info(PROGRESS_TRACKER[task_id])

        except Exception as e:
            PROGRESS_TRACKER[task_id]["status"] = f"failed: {str(e)}"
    
    async def get_students_by_batch(self, batch_id: str):
        if self.student_collection is None:
            logger.error("Database collection is not initialized.")
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, 
                detail="Database not initialized."
            )
        
        try:
            students = await self.student_collection.find({
                "batch_id": batch_id
            }).to_list(length=None)
            for student in students:
                student["_id"] = str(student["_id"])
            
            return students
        except Exception as e:
            raise HTTPException(status_code=500, detail=f"Error fetching students, {str(e)}")
    async def get_student_by_id(self, student_id: str):
        """Fetch a student member by their ID."""
        if self.student_collection is None:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Database not initialized."
            )

        try:
            student = await self.student_collection.find_one({"user_id":student_id})
           
            if student is None:
                raise HTTPException(
                    status_code=status.HTTP_404_NOT_FOUND,
                    detail="Student not found"
                )

            student["_id"] = str(student["_id"])
            return student
        except Exception as e:
            logger.error(f"Error retrieving student with ID {student_id}: {str(e)}")
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Error retrieving student from the database."
            )
# Initialize the student manager instance
student_mgr = StudentMgr()
