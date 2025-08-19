# from datetime import datetime, date
# from emes.db.database import DatabaseConnection
# from fastapi import HTTPException, status
# from bson import ObjectId
# from emes.services.program_services import program_mgr
# from emes.services.user_services import user_mgr
# from emes.schemas.users import Faculty, User
# import logging

# # Set up logging to show only error-level messages in the terminal
# logging.basicConfig(level=logging.ERROR)
# logger = logging.getLogger(__name__)

# class FacultyMgr:
#     def __init__(self) -> None:
#         self.db = None
#         self.faculty_collection = None

#     async def initialize(self):
#         """Initialize the database and faculty collection."""
#         try:
#             self.db = DatabaseConnection()
#             self.faculty_collection = await self.db.get_collection("faculties")

#             if self.faculty_collection is None:
#                 raise HTTPException(
#                     status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
#                     detail="Failed to connect to the faculty database."
#                 )
#         except Exception as e:
#             logger.error(f"Error initializing faculty database: {str(e)}")
#             raise HTTPException(
#                 status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
#                 detail="Error initializing faculty database."
#             )

#     async def check_email_exists(self, email: str):
#         """Check if a faculty member's email already exists."""
#         if self.faculty_collection is None:
#             raise HTTPException(
#                 status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
#                 detail="Database not initialized."
#             )

#         try:
#             return await self.faculty_collection.find_one({"email": email})
#         except Exception as e:
#             logger.error(f"Error checking email existence: {str(e)}")
#             raise HTTPException(
#                 status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
#                 detail=f"Error occurred while checking email: {str(e)}"
#             )

#     async def get_all_faculties(self):
#         """Fetch all faculties from the database."""
#         if self.faculty_collection is None:
#             raise HTTPException(
#                 status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
#                 detail="Database not initialized."
#             )

#         try:
#             faculties = await self.faculty_collection.find().to_list(100)
#             for faculty in faculties:
#                 faculty["_id"] = str(faculty["_id"])
#                 program=None
                
#                 program = await program_mgr.get_program_by_id(faculty["program_id"])
#                 faculty["program"] = program
                
#             return faculties
#         except Exception as e:
#             logger.error(f"Error retrieving faculties: {str(e)}")
#             raise HTTPException(
#                 status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
#                 detail="Error retrieving faculties from the database."
#             )

#     async def add_faculty_to_db(self, faculty: Faculty):
#         """Add a faculty to the database."""
#         if self.faculty_collection is None:
#             raise HTTPException(
#                 status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
#                 detail="Database not initialized."
#             )

#         try:
#             existing_user = await self.check_email_exists(faculty.email)
#             if existing_user:
#                 raise HTTPException(
#                     status_code=status.HTTP_409_CONFLICT,
#                     detail="Email already registered"
#                 )

#             faculty_data = faculty.dict(exclude_none=True)

#             # Convert date fields to datetime
#             for field in ["dob", "join_date", "end_date", "created_at", "updated_at"]:
#                 if isinstance(faculty_data.get(field), date):
#                     faculty_data[field] = datetime.combine(faculty_data[field], datetime.min.time())

#             # Create a user entry for the faculty
#             faculty_user = User(
#                 first_name=faculty.first_name,
#                 middle_name=faculty.middle_name or None,
#                 last_name=faculty.last_name or None,
#                 email=faculty.email,
#                 role="Faculty",
#                 status="Inactive"
#             )

#             # Add user to database
#             user_result = await user_mgr.add_user_to_db(faculty_user)

#             if not user_result.inserted_id:
#                 logger.error(f"Failed to insert user: {user_result}")
#                 raise HTTPException(
#                     status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
#                     detail="Failed to insert user into the database"
#                 )

#             faculty_data["user_id"] = str(user_result.inserted_id)
#             faculty_data["created_at"] = datetime.utcnow()
#             faculty_data["updated_at"] = datetime.utcnow()

#             # Insert faculty into the database
#             result = await self.faculty_collection.insert_one(faculty_data)

#             if not result.inserted_id:
#                 logger.error("Failed to insert faculty into the database")
#                 raise HTTPException(
#                     status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
#                     detail="Failed to insert faculty into the database"
#                 )

#             return {"message": "Faculty Added Successfully", "faculty_id": str(result.inserted_id)}

#         except Exception as e:
#             logger.exception("Error adding faculty")
#             raise HTTPException(
#                 status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
#                 detail=f"An error occurred while adding the faculty: {str(e)}"
#             )

#     async def get_faculty_by_id(self, faculty_id: str):
#         """Fetch a faculty member by their ID."""
#         if self.faculty_collection is None:
#             raise HTTPException(
#                 status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
#                 detail="Database not initialized."
#             )

#         try:
#             faculty = await self.faculty_collection.find_one({"user_id":faculty_id})
           
#             if faculty is None:
#                 raise HTTPException(
#                     status_code=status.HTTP_404_NOT_FOUND,
#                     detail="Faculty not found"
#                 )

#             faculty["_id"] = str(faculty["_id"])
#             return faculty
#         except Exception as e:
#             logger.error(f"Error retrieving faculty with ID {faculty_id}: {str(e)}")
#             raise HTTPException(
#                 status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
#                 detail="Error retrieving faculty from the database."
#             )

    
    
    
    
#     async def update_faculty(self, faculty_id: str, faculty_data: dict):
#         """Update a faculty record."""
#         if self.faculty_collection is None:
#             raise HTTPException(
#                 status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
#                 detail="Database not initialized."
#             )

#         try:
#             faculty_object_id = ObjectId(faculty_id)

#             for field in ["dob", "join_date", "end_date", "updated_at"]:
#                 if field in faculty_data and isinstance(faculty_data[field], date):
#                     faculty_data[field] = datetime.combine(faculty_data[field], datetime.min.time())

#             faculty_data["updated_at"] = datetime.utcnow()

#             update_result = await self.faculty_collection.update_one(
#                 {"_id": faculty_object_id}, {"$set": faculty_data}
#             )

#             if update_result.matched_count == 0:
#                 raise HTTPException(
#                     status_code=status.HTTP_404_NOT_FOUND,
#                     detail="Faculty not found"
#                 )

#             return {"message": "Faculty updated successfully"}

#         except Exception as e:
#             logger.error(f"Error updating faculty {faculty_id}: {str(e)}")
#             raise HTTPException(
#                 status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
#                 detail="Error updating faculty."
#             )

#     async def delete_faculty(self, faculty_id: str):
#         """Delete a faculty record."""
#         if self.faculty_collection is None:
#             raise HTTPException(
#                 status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
#                 detail="Database not initialized."
#             )

#         try:
#             faculty_object_id = ObjectId(faculty_id)

#             delete_result = await self.faculty_collection.delete_one({"_id": faculty_object_id})

#             if delete_result.deleted_count == 0:
#                 raise HTTPException(
#                     status_code=status.HTTP_404_NOT_FOUND,
#                     detail="Faculty not found"
#                 )

#             return {"message": "Faculty deleted successfully"}

#         except Exception as e:
#             logger.error(f"Error deleting faculty {faculty_id}: {str(e)}")
#             raise HTTPException(
#                 status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
#                 detail="Error deleting faculty."
#             )
#     async def get_faculty_assigned_courses(self, faculty_id: str):
#         if self.faculty_collection is None:
#             raise HTTPException(
#                 status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
#                 detail="Database not initialized."
#             )

#         try:
#             print(f"Fetching courses for faculty ID: {faculty_id}")  # Debugging
#             if not faculty_id:
#                 raise HTTPException(
#                     status_code=status.HTTP_400_BAD_REQUEST,
#                     detail="Faculty ID is missing."
#                 )

#             faculty = await self.faculty_collection.find_one({"user_id": faculty_id})

#             if not faculty:
#                 print(f"Faculty not found for user_id: {faculty_id}")  # Debugging
#                 raise HTTPException(
#                     status_code=status.HTTP_404_NOT_FOUND,
#                     detail=f"Faculty not found for user_id: {faculty_id}"
#                 )

#             courses = faculty.get("assigned_courses", [])

#             return courses

#         except Exception as e:
#             print(f"Error retrieving faculty courses: {str(e)}")  # Debugging
#             raise HTTPException(
#                 status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
#                 detail=f"Error retrieving faculty from the database: {str(e)}"
#             )


# faculty_mgr = FacultyMgr()


#Today 4 August


# from datetime import datetime, date
# from emes.db.database import DatabaseConnection
# from fastapi import HTTPException, status
# from bson import ObjectId
# from emes.services.program_services import program_mgr
# from emes.services.user_services import user_mgr
# from emes.schemas.users import Faculty, User
# import logging

# # Set up logging to show only error-level messages in the terminal
# logging.basicConfig(level=logging.ERROR)
# logger = logging.getLogger(__name__)

# class FacultyMgr:
#     def __init__(self) -> None:
#         self.db = None
#         self.faculty_collection = None

#     async def initialize(self):
#         """Initialize the database and faculty collection."""
#         try:
#             self.db = DatabaseConnection()
#             self.faculty_collection = await self.db.get_collection("faculties")

#             if self.faculty_collection is None:
#                 raise HTTPException(
#                     status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
#                     detail="Failed to connect to the faculty database."
#                 )
#         except Exception as e:
#             logger.error(f"Error initializing faculty database: {str(e)}")
#             raise HTTPException(
#                 status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
#                 detail="Error initializing faculty database."
#             )

#     async def check_email_exists(self, email: str):
#         """Check if a faculty member's email already exists."""
#         if self.faculty_collection is None:
#             raise HTTPException(
#                 status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
#                 detail="Database not initialized."
#             )

#         try:
#             return await self.faculty_collection.find_one({"email": email})
#         except Exception as e:
#             logger.error(f"Error checking email existence: {str(e)}")
#             raise HTTPException(
#                 status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
#                 detail=f"Error occurred while checking email: {str(e)}"
#             )

#     async def get_all_faculties(self):
#         """Fetch all faculties from the database."""
#         if self.faculty_collection is None:
#             raise HTTPException(
#                 status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
#                 detail="Database not initialized."
#             )

#         try:
#             faculties = await self.faculty_collection.find().to_list(100)
#             for faculty in faculties:
#                 faculty["_id"] = str(faculty["_id"])
#                 program=None
                
#                 program = await program_mgr.get_program_by_id(faculty["program_id"])
#                 faculty["program"] = program
                
#             return faculties
#         except Exception as e:
#             logger.error(f"Error retrieving faculties: {str(e)}")
#             raise HTTPException(
#                 status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
#                 detail="Error retrieving faculties from the database."
#             )

#     async def add_faculty_to_db(self, faculty: Faculty):
#         """Add a faculty to the database."""
#         if self.faculty_collection is None:
#             raise HTTPException(
#                 status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
#                 detail="Database not initialized."
#             )

#         try:
#             existing_user = await self.check_email_exists(faculty.email)
#             if existing_user:
#                 raise HTTPException(
#                     status_code=status.HTTP_409_CONFLICT,
#                     detail="Email already registered"
#                 )

#             faculty_data = faculty.dict(exclude_none=True)

#             # Convert date fields to datetime
#             for field in ["dob", "join_date", "end_date", "created_at", "updated_at"]:
#                 if isinstance(faculty_data.get(field), date):
#                     faculty_data[field] = datetime.combine(faculty_data[field], datetime.min.time())

#             # Create a user entry for the faculty
#             faculty_user = User(
#                 first_name=faculty.first_name,
#                 middle_name=faculty.middle_name or None,
#                 last_name=faculty.last_name or None,
#                 email=faculty.email,
#                 role="Faculty",
#                 status="Inactive"
#             )

#             # Add user to database
#             user_result = await user_mgr.add_user_to_db(faculty_user)

#             if not user_result.inserted_id:
#                 logger.error(f"Failed to insert user: {user_result}")
#                 raise HTTPException(
#                     status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
#                     detail="Failed to insert user into the database"
#                 )

#             faculty_data["user_id"] = str(user_result.inserted_id)
#             faculty_data["created_at"] = datetime.utcnow()
#             faculty_data["updated_at"] = datetime.utcnow()

#             # Insert faculty into the database
#             result = await self.faculty_collection.insert_one(faculty_data)

#             if not result.inserted_id:
#                 logger.error("Failed to insert faculty into the database")
#                 raise HTTPException(
#                     status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
#                     detail="Failed to insert faculty into the database"
#                 )

#             return {"message": "Faculty Added Successfully", "faculty_id": str(result.inserted_id)}

#         except Exception as e:
#             logger.exception("Error adding faculty")
#             raise HTTPException(
#                 status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
#                 detail=f"An error occurred while adding the faculty: {str(e)}"
#             )

#     async def get_faculty_by_id(self, faculty_id: str):
#         """Fetch a faculty member by their ID."""
#         if self.faculty_collection is None:
#             raise HTTPException(
#                 status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
#                 detail="Database not initialized."
#             )

#         try:
#             faculty = await self.faculty_collection.find_one({"user_id":faculty_id})
           
#             if faculty is None:
#                 raise HTTPException(
#                     status_code=status.HTTP_404_NOT_FOUND,
#                     detail="Faculty not found"
#                 )

#             faculty["_id"] = str(faculty["_id"])
#             return faculty
#         except Exception as e:
#             logger.error(f"Error retrieving faculty with ID {faculty_id}: {str(e)}")
#             raise HTTPException(
#                 status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
#                 detail="Error retrieving faculty from the database."
#             )

    
    
    
    
#     async def update_faculty(self, faculty_id: str, faculty_data: dict):
#         """Update a faculty record."""
#         if self.faculty_collection is None:
#             raise HTTPException(
#                 status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
#                 detail="Database not initialized."
#             )

#         try:
#             faculty_object_id = ObjectId(faculty_id)

#             for field in ["dob", "join_date", "end_date", "updated_at"]:
#                 if field in faculty_data and isinstance(faculty_data[field], date):
#                     faculty_data[field] = datetime.combine(faculty_data[field], datetime.min.time())

#             faculty_data["updated_at"] = datetime.utcnow()

#             update_result = await self.faculty_collection.update_one(
#                 {"_id": faculty_object_id}, {"$set": faculty_data}
#             )

#             if update_result.matched_count == 0:
#                 raise HTTPException(
#                     status_code=status.HTTP_404_NOT_FOUND,
#                     detail="Faculty not found"
#                 )

#             return {"message": "Faculty updated successfully"}

#         except Exception as e:
#             logger.error(f"Error updating faculty {faculty_id}: {str(e)}")
#             raise HTTPException(
#                 status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
#                 detail="Error updating faculty."
#             )

#     async def delete_faculty(self, faculty_id: str):
#         """Delete a faculty record."""
#         if self.faculty_collection is None:
#             raise HTTPException(
#                 status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
#                 detail="Database not initialized."
#             )

#         try:
#             faculty_object_id = ObjectId(faculty_id)

#             delete_result = await self.faculty_collection.delete_one({"_id": faculty_object_id})

#             if delete_result.deleted_count == 0:
#                 raise HTTPException(
#                     status_code=status.HTTP_404_NOT_FOUND,
#                     detail="Faculty not found"
#                 )

#             return {"message": "Faculty deleted successfully"}

#         except Exception as e:
#             logger.error(f"Error deleting faculty {faculty_id}: {str(e)}")
#             raise HTTPException(
#                 status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
#                 detail="Error deleting faculty."
#             )
#     async def get_faculty_assigned_courses(self, faculty_id: str):
#         if self.faculty_collection is None:
#             raise HTTPException(
#                 status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
#                 detail="Database not initialized."
#             )

#         try:
#             print(f"Fetching courses for faculty ID: {faculty_id}")  # Debugging
#             if not faculty_id:
#                 raise HTTPException(
#                     status_code=status.HTTP_400_BAD_REQUEST,
#                     detail="Faculty ID is missing."
#                 )

#             faculty = await self.faculty_collection.find_one({"user_id": faculty_id})

#             if not faculty:
#                 print(f"Faculty not found for user_id: {faculty_id}")  # Debugging
#                 raise HTTPException(
#                     status_code=status.HTTP_404_NOT_FOUND,
#                     detail=f"Faculty not found for user_id: {faculty_id}"
#                 )

#             courses = faculty.get("assigned_courses", [])

#             return courses

#         except Exception as e:
#             print(f"Error retrieving faculty courses: {str(e)}")  # Debugging
#             raise HTTPException(
#                 status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
#                 detail=f"Error retrieving faculty from the database: {str(e)}"
#             )
    
# # Tommorow  starts from heree check from here

# async def get_course_by_faculty_batch_semester(self, faculty_id: str, batch_id: str, semester: str):
#     """Return the course assigned to a faculty for a specific batch and semester."""
#     if self.faculty_collection is None:
#         raise HTTPException(
#             status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
#             detail="Database not initialized."
#         )

#     try:
#         # Convert semester to int (safely)
#         try:
#             semester = int(semester)
#         except ValueError:
#             raise HTTPException(
#                 status_code=status.HTTP_400_BAD_REQUEST,
#                 detail="Semester must be an integer."
#             )

#         faculty = await self.faculty_collection.find_one({"user_id": faculty_id})
#         print("📘 Faculty fetched from DB:", faculty)

#         if not faculty:
#             raise HTTPException(
#                 status_code=status.HTTP_404_NOT_FOUND,
#                 detail=f"Faculty not found for user_id: {faculty_id}"
#             )

#         assigned_courses = faculty.get("assigned_courses", [])
#         print("📘 Assigned Courses:", assigned_courses)

#         # Search for a matching course assignment
#         for course in assigned_courses:
#             print("🔍 Checking course:", course)
#             if (
#                 course.get("batch_id") == batch_id and
#                 course.get("semester") == semester
#             ):
#                 print("✅ Match found:", course)
#                 return course  # Return the matching course dict

#         print("❌ No course assignment matched.")
#         return None  # No match found

#     except Exception as e:
#         print(f"❗ Error checking course assignment for faculty: {str(e)}")
#         raise HTTPException(
#             status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
#             detail="Error checking course assignment."
#         )

    
# faculty_mgr = FacultyMgr()






#Now BELOW



from datetime import datetime, date
from emes.db.database import DatabaseConnection
from fastapi import HTTPException, status
from bson import ObjectId
from emes.services.program_services import program_mgr
from emes.services.user_services import user_mgr
from emes.schemas.users import Faculty, User
import logging

# Set up logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


class FacultyMgr:
    def __init__(self) -> None:
        self.db = None
        self.faculty_collection = None
        self.assignment_collection = None   # ✅ Added

    async def initialize(self):
        """Initialize the database and collections."""
        try:
            self.db = DatabaseConnection()
            self.faculty_collection = await self.db.get_collection("faculties")
            # ✅ FIX: corrected to match your actual collection name
            self.assignment_collection = await self.db.get_collection("course_assignment")

            if self.faculty_collection is None or self.assignment_collection is None:
                raise HTTPException(
                    status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                    detail="Failed to connect to the database collections."
                )
        except Exception as e:
            logger.error(f"Error initializing faculty database: {str(e)}")
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Error initializing faculty database."
            )

    async def check_email_exists(self, email: str):
        """Check if a faculty member's email already exists."""
        if self.faculty_collection is None:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Database not initialized."
            )

        try:
            return await self.faculty_collection.find_one({"email": email})
        except Exception as e:
            logger.error(f"Error checking email existence: {str(e)}")
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail=f"Error occurred while checking email: {str(e)}"
            )

    async def get_all_faculties(self):
        """Fetch all faculties from the database."""
        if self.faculty_collection is None:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Database not initialized."
            )

        try:
            faculties = await self.faculty_collection.find().to_list(100)
            for faculty in faculties:
                faculty["_id"] = str(faculty["_id"])
                program = await program_mgr.get_program_by_id(faculty["program_id"])
                faculty["program"] = program

            return faculties
        except Exception as e:
            logger.error(f"Error retrieving faculties: {str(e)}")
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Error retrieving faculties from the database."
            )

    async def add_faculty_to_db(self, faculty: Faculty):
        """Add a faculty to the database."""
        if self.faculty_collection is None:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Database not initialized."
            )

        try:
            existing_user = await self.check_email_exists(faculty.email)
            if existing_user:
                raise HTTPException(
                    status_code=status.HTTP_409_CONFLICT,
                    detail="Email already registered"
                )

            faculty_data = faculty.dict(exclude_none=True)

            # Convert date fields to datetime
            for field in ["dob", "join_date", "end_date", "created_at", "updated_at"]:
                if isinstance(faculty_data.get(field), date):
                    faculty_data[field] = datetime.combine(faculty_data[field], datetime.min.time())

            # Create a user entry for the faculty
            faculty_user = User(
                first_name=faculty.first_name,
                middle_name=faculty.middle_name or None,
                last_name=faculty.last_name or None,
                email=faculty.email,
                role="Faculty",
                status="Inactive"
            )

            # Add user to database
            user_result = await user_mgr.add_user_to_db(faculty_user)

            if not user_result.inserted_id:
                logger.error(f"Failed to insert user: {user_result}")
                raise HTTPException(
                    status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                    detail="Failed to insert user into the database"
                )

            faculty_data["user_id"] = str(user_result.inserted_id)
            faculty_data["created_at"] = datetime.utcnow()
            faculty_data["updated_at"] = datetime.utcnow()

            # Insert faculty into the database
            result = await self.faculty_collection.insert_one(faculty_data)

            if not result.inserted_id:
                logger.error("Failed to insert faculty into the database")
                raise HTTPException(
                    status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                    detail="Failed to insert faculty into the database"
                )

            return {"message": "Faculty Added Successfully", "faculty_id": str(result.inserted_id)}

        except Exception as e:
            logger.exception("Error adding faculty")
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail=f"An error occurred while adding the faculty: {str(e)}"
            )

    async def get_faculty_by_id(self, faculty_id: str):
        """Fetch a faculty member by their user_id."""
        if self.faculty_collection is None:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Database not initialized."
            )

        try:
            faculty = await self.faculty_collection.find_one({"user_id": faculty_id})

            if faculty is None:
                raise HTTPException(
                    status_code=status.HTTP_404_NOT_FOUND,
                    detail="Faculty not found"
                )

            faculty["_id"] = str(faculty["_id"])
            return faculty
        except Exception as e:
            logger.error(f"Error retrieving faculty with ID {faculty_id}: {str(e)}")
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Error retrieving faculty from the database."
            )

    async def update_faculty(self, faculty_id: str, faculty_data: dict):
        """Update a faculty record."""
        if self.faculty_collection is None:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Database not initialized."
            )

        try:
            faculty_object_id = ObjectId(faculty_id)

            for field in ["dob", "join_date", "end_date", "updated_at"]:
                if field in faculty_data and isinstance(faculty_data[field], date):
                    faculty_data[field] = datetime.combine(faculty_data[field], datetime.min.time())

            faculty_data["updated_at"] = datetime.utcnow()

            update_result = await self.faculty_collection.update_one(
                {"_id": faculty_object_id}, {"$set": faculty_data}
            )

            if update_result.matched_count == 0:
                raise HTTPException(
                    status_code=status.HTTP_404_NOT_FOUND,
                    detail="Faculty not found"
                )

            return {"message": "Faculty updated successfully"}

        except Exception as e:
            logger.error(f"Error updating faculty {faculty_id}: {str(e)}")
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Error updating faculty."
            )

    async def delete_faculty(self, faculty_id: str):
        """Delete a faculty record."""
        if self.faculty_collection is None:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Database not initialized."
            )

        try:
            faculty_object_id = ObjectId(faculty_id)

            delete_result = await self.faculty_collection.delete_one({"_id": faculty_object_id})

            if delete_result.deleted_count == 0:
                raise HTTPException(
                    status_code=status.HTTP_404_NOT_FOUND,
                    detail="Faculty not found"
                )

            return {"message": "Faculty deleted successfully"}

        except Exception as e:
            logger.error(f"Error deleting faculty {faculty_id}: {str(e)}")
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Error deleting faculty."
            )

    async def get_faculty_assigned_courses(self, faculty_id: str):
        """Get all assigned courses from faculty record (if embedded)."""
        if self.faculty_collection is None:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Database not initialized."
            )

        try:
            logger.info("Fetching courses for faculty ID: %s", faculty_id)
            if not faculty_id:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="Faculty ID is missing."
                )

            faculty = await self.faculty_collection.find_one({"user_id": faculty_id})

            if not faculty:
                logger.warning("Faculty not found for user_id=%s", faculty_id)
                raise HTTPException(
                    status_code=status.HTTP_404_NOT_FOUND,
                    detail=f"Faculty not found for user_id: {faculty_id}"
                )

            return faculty.get("assigned_courses", [])

        except Exception as e:
            logger.error("Error retrieving faculty courses: %s", str(e))
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail=f"Error retrieving faculty from the database: {str(e)}"
            )

    async def get_course_by_faculty_batch(self, faculty_id: str, batch_id: str):
        """
        ✅ Return the course assigned to a faculty for a specific batch.
        Note: semester is NOT stored in `course_assignment`, so it is ignored.
        """
        if self.assignment_collection is None:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Assignment collection not initialized."
            )

        try:
            logger.info("🔍 Searching assignment for faculty.user_id=%s, batch_id=%s", faculty_id, batch_id)

            assignment = await self.assignment_collection.find_one(
                {
                    "faculty_id": faculty_id,  # ⚡ matches faculty.user_id
                    "batch_id": batch_id
                }
            )

            if not assignment:
                logger.warning("❌ No assignment found for faculty_id=%s, batch_id=%s", faculty_id, batch_id)
                return None

            assignment["_id"] = str(assignment["_id"])
            logger.info("✅ Assignment found: %s", assignment)
            return assignment

        except Exception as e:
            logger.error("❌ Error in get_course_by_faculty_batch: %s", e)
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Error fetching faculty assignment."
            )


faculty_mgr = FacultyMgr()


