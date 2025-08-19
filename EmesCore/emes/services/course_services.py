from datetime import datetime
from fastapi import HTTPException, status
from emes.db.database import DatabaseConnection
from emes.schemas.course import Course
from bson import ObjectId
from emes.schemas.mapping import CourseAssignment
from emes.services.faculty_services import faculty_mgr
from emes.services.program_services import program_mgr
from emes.services.mapping_services import mapping_mgr

class CourseMgr:
    def __init__(self):
        self.db = None
        self.course_collection = None

    async def initialize(self):
        """Initialize the database connection and collection."""
        self.db = DatabaseConnection()
        self.course_collection = await self.db.get_collection("courses")

    async def add_course_to_db(self, course: Course):
        if self.course_collection is None:
            raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="Database not initialized.")
        try:
            course_data = course.dict(exclude_none=True)
            course_data["created_at"] = datetime.now()
            course_data["updated_at"] = datetime.now()
            result = await self.course_collection.insert_one(course_data)
            if not result or not getattr(result, "inserted_id", None):
                raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="Failed to insert course into the database")
            return result
        except Exception as e:
            raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="Database error: " + str(e))

    async def get_all_courses(self):
        if self.course_collection is None:
            raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="Database not initialized.")
        try:
            course_cursor = self.course_collection.find()
            course_data = []
            async for course in course_cursor:
                course["_id"] = str(course["_id"])
                program = None
                if course.get("program_id") is not None:
                    program = await program_mgr.get_program_by_id(course["program_id"])
                course["program"] = program
                course_data.append(course)
            return course_data
        except Exception as e:
            print(f"Error fetching courses: {e}")
            raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail=f"Database error: {str(e)}")

    async def delete_course_in_db(self, course_id: str):
        if self.course_collection is None:
            raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="Database not initialized.")
        try:
            course_object_id = ObjectId(course_id)
            result = await self.course_collection.delete_one({"_id": course_object_id})
            if not result or getattr(result, "deleted_count", 0) == 0:
                raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Course not found")
            return result
        except Exception as e:
            raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="Database error: " + str(e))

    async def update_course_in_db(self, course_id: str, course: Course):
        if self.course_collection is None:
            raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="Database not initialized.")
        try:
            course_object_id = ObjectId(course_id)
        except Exception:
            raise HTTPException(status_code=400, detail="Invalid course ID format")
        updated_data = course.dict(exclude_unset=True)
        updated_data["updated_at"] = datetime.now()
        result = await self.course_collection.update_one({"_id": course_object_id}, {"$set": updated_data})
        if not result or getattr(result, "matched_count", 0) == 0:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Course not found")
        return result

    async def get_course_by_id(self, course_id: str):
        if self.course_collection is None:
            raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="Database not initialized.")
        try:
            course_object_id = ObjectId(course_id)
            course = await self.course_collection.find_one({"_id": course_object_id})
            if course is None:
                raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Course not found")
            course["_id"] = str(course["_id"])
            program = None
            if "program_id" in course and course["program_id"]:
                program = await program_mgr.get_program_by_id(course["program_id"])
            course["program"] = program
            return course
        except Exception as e:
            raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="Database error: " + str(e))

    async def assign_course(self, course_id, assignment_data: CourseAssignment):
        try:
            course_object_id = ObjectId(course_id)
            course = await self.course_collection.find_one({"_id": course_object_id})
            if course is None:
                raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Course not found")

            # Add to active assignment
            result = await mapping_mgr.add_course_assignment(assignment_data)
            if not result:
                raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="Failed to insert course assignment into the database")

            # Save to assignment history
            dict_data = assignment_data.model_dump(exclude_none=True)
            dict_data["status"] = "Assigned"
            dict_data["assigned_date"] = datetime.now()
            result = await mapping_mgr.save_course_assignment(dict_data)
            if not result:
                raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="Failed to save in assignment history")
            return result
        except Exception as e:
            raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail=f"Error Assigning Course. {str(e)}")

    async def get_course_assignments(self, faculty_id: str):
        try:
            assignments = await mapping_mgr.get_course_assignments(faculty_id)
            for assignment in assignments:
                assignment["_id"] = str(assignment["_id"])
                course = await self.get_course_by_id(assignment["course_id"])
                assignment["course"] = course
            return assignments
        except Exception as e:
            raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="Database error: " + str(e))

    async def get_courses_with_faculty(self, semester: int, batch_id: str):
        """Return courses for a given batch and semester with assigned faculty info."""
        try:
            if mapping_mgr.course_assignment is None:
                raise HTTPException(status_code=500, detail="Mapping collection not initialized")

            # Fetch assignments for batch + semester
            assignments = await mapping_mgr.course_assignment.find({"batch_id": batch_id, "semester": semester}).to_list(length=1000)

            results = []
            for assignment in assignments:
                assignment["_id"] = str(assignment["_id"])

                # Fetch course info
                try:
                    course = await self.get_course_by_id(assignment["course_id"])
                except Exception:
                    course = None

                # Fetch faculty info
                try:
                    faculty = await faculty_mgr.get_faculty_by_id(assignment.get("faculty_id"))
                    faculty_name = getattr(faculty, "full_name", None) or f"{faculty.first_name} {faculty.last_name}".strip()
                except Exception:
                    faculty_name = "Unknown"

                results.append({
                    "assignment_id": assignment["_id"],
                    "course_id": assignment.get("course_id"),
                    "faculty_id": assignment.get("faculty_id"),
                    "faculty_name": faculty_name,
                    "course": course,
                    "semester": assignment.get("semester"),
                    "batch_id": assignment.get("batch_id")
                })

            return results
        except Exception as e:
            raise HTTPException(status_code=500, detail=f"Error fetching courses with assignments: {str(e)}")


# Singleton instance
course_mgr = CourseMgr()
    