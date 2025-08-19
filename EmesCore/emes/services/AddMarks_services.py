
from fastapi import HTTPException
from emes.db.database import DatabaseConnection
from emes.services.faculty_services import faculty_mgr
import logging

logger = logging.getLogger(__name__)

class AddMarksService:
    def __init__(self):
        self.db = None
        self.mark_collection = None

    async def initialize(self):
        if self.db is None:
            self.db = DatabaseConnection()
        if self.mark_collection is None:
            self.mark_collection = await self.db.get_collection("marks")
        await faculty_mgr.initialize()
        if self.mark_collection is None:
            raise HTTPException(status_code=500, detail="Marks collection not found.")

    async def add_marks(self, data: dict, course_id: str):
        data["course_id"] = course_id
        return await self.add_marks_from_form(data)

    async def add_marks_from_form(self, data: dict):
        # Map mark_type to actual field name in DB
        allowed_types = {
            "first_internal": "first_internal",
            "second_internal": "second_internal",
            "assignment1": "assignment1",
            "assignment2": "assignment2",
            "class_performance": "class_performance"
        }

        mark_type = str(data.get("mark_type"))
        if mark_type not in allowed_types:
            raise HTTPException(status_code=400, detail="Invalid mark type.")

        mark_field = allowed_types[mark_type]
        # Support both schema field names and plain mark_type
        mark_value = data.get(f"{mark_type}_mark") or data.get(mark_type)
        if mark_value is None:
            raise HTTPException(status_code=400, detail=f"Missing mark for {mark_field}")

        faculty_id = str(data.get("faculty_id")).strip()
        if not faculty_id:
            raise HTTPException(status_code=400, detail="Faculty ID is required.")

        faculty = await faculty_mgr.get_faculty_by_id(faculty_id)
        if not faculty:
            raise HTTPException(status_code=404, detail="Faculty not found.")

        assignment = await faculty_mgr.get_course_by_faculty_batch(
            faculty_id=faculty_id,
            batch_id=data["batch_id"]
        )

        if assignment is None or "course_id" not in assignment:
            raise HTTPException(status_code=404, detail="No course assigned to this faculty for the given batch.")

        course_id = assignment["course_id"]

        # ✅ Filter per student/course/batch/semester (group all marks in one document)
        filter_query = {
            "student_id": data["student_id"],
            "course_id": course_id,
            "batch_id": data["batch_id"],
            "semester": data["semester"]
        }

        update_data = {
            "$set": {
                mark_field: float(mark_value),
                "faculty_id": faculty_id,
                "course_id": course_id
            }
        }

        # Upsert: update existing document or create new one
        result = await self.mark_collection.update_one(filter_query, update_data, upsert=True)

        if result.upserted_id:
            return {"inserted_id": str(result.upserted_id)}
        elif result.modified_count > 0:
            return {"updated": True}
        else:
            return {"message": "Mark already exists with same value."}

    # Generic getter for filters
    async def get_marks(self, filters: dict):
        if self.mark_collection is None:
            await self.initialize()
        cursor = self.mark_collection.find(filters)
        marks_list = await cursor.to_list(length=None)
        for mark in marks_list:
            mark["_id"] = str(mark["_id"])
        return marks_list

    async def get_marks_by_student(self, student_id: str, course_id: str):
        marks = await self.mark_collection.find({
            "student_id": student_id,
            "course_id": course_id
        }).to_list(100)
        for mark in marks:
            mark["_id"] = str(mark["_id"])
        return marks

    async def get_marks_by_course(self, course_id: str):
        marks = await self.mark_collection.find({
            "course_id": course_id
        }).to_list(100)
        for mark in marks:
            mark["_id"] = str(mark["_id"])
        return marks

    async def update_marks(self, mark_id: str, mark_data: dict):
        from bson import ObjectId
        result = await self.mark_collection.update_one(
            {"_id": ObjectId(mark_id)},
            {"$set": mark_data}
        )
        if result.matched_count == 0:
            raise HTTPException(status_code=404, detail="Marks not found.")
        return {"message": "Marks Updated Successfully"}

    async def delete_marks(self, mark_id: str):
        from bson import ObjectId
        result = await self.mark_collection.delete_one({"_id": ObjectId(mark_id)})
        if result.deleted_count == 0:
            raise HTTPException(status_code=404, detail="Marks not found.")
        return {"message": "Marks Deleted Successfully"}

    # Calculate total internal marks for grouped document
    async def calculate_total_internal_marks(self, course_id: str, semester: int):
        if self.mark_collection is None:
            await self.initialize()

        required_fields = ["first_internal", "second_internal", "assignment1", "assignment2", "class_performance"]

        marks_list = await self.mark_collection.find({
            "course_id": course_id,
            "semester": semester
        }).to_list(length=1000)

        updated_marks = []
        for mark in marks_list:
            missing_fields = [f for f in required_fields if f not in mark]
            if missing_fields:
                mark["error"] = f"Missing fields: {', '.join(missing_fields)}"
                updated_marks.append(mark)
                continue

            try:
                # Convert internal exams to 10 scale
                e1_converted = (mark.get("first_internal", 0) / 25) * 10
                e2_converted = (mark.get("second_internal", 0) / 25) * 10
                internal_avg = (e1_converted + e2_converted) / 2

                total_mark = round(
                    internal_avg +
                    mark.get("assignment1", 0) +
                    mark.get("assignment2", 0) +
                    mark.get("class_performance", 0),
                    2
                )

                await self.mark_collection.update_one(
                    {"_id": mark["_id"]},
                    {"$set": {"total_internal_mark": total_mark}}
                )

                mark["total_internal_mark"] = total_mark
            except Exception as e:
                mark["error"] = f"Calculation error: {str(e)}"

            mark["_id"] = str(mark["_id"])
            updated_marks.append(mark)

        return {"count": len(updated_marks), "results": updated_marks}


# Singleton instance
add_marks_mgr = AddMarksService()
