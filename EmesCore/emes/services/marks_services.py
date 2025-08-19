from fastapi import HTTPException
from emes.db.database import DatabaseConnection
from emes.services.student_services import student_mgr
import pandas as pd


class MarksMgr:
    def __init__(self):
        self.db = None
        self.mark_collection = None
    
    async def initialize(self):
        self.db = DatabaseConnection()
        self.mark_collection = await self.db.get_collection("marks")
        
    async def import_marks_to_db(self, file_path:str, course_id: str, mark_type: str, batch_id:str, semester: int):
        if mark_type not in ["first_internal", "second_internal", "assignment_1", "assignment_2", "class_performance"]:
            raise HTTPException(status_code=400, detail="Invalid mark type")
        
        student_map = {}
        students = await student_mgr.get_students_by_batch(batch_id)
        for s in students:
            # Safely join name parts (skip None or empty values)
            name_parts = [s.get("first_name"), s.get("middle_name"), s.get("last_name")]
            full_name = " ".join(filter(None, name_parts)).strip()

            student_map[full_name] = s["user_id"]
        print(f"Students: {student_map}")
        df = pd.read_csv(file_path)
        if "student_name" not in df.columns or "mark" not in df.columns or "total" not in df.columns:
            raise HTTPException(status_code=400, detail="File must contain 'student_id', 'mark' and 'total' columns")
        updated, errors = [], []
        
        for i, (_, row) in enumerate(df.iterrows()):
            raw = row.to_dict()
            
            mark_value = raw.get("mark")
            total = raw.get("total")
            
            student_name = raw.get("student_name")
            if not student_name or student_name not in student_map:
                errors.append({**raw, "error": "Invalid Student"})
                continue
            raw["student_id"] = student_map[student_name]
            raw.pop("student_name", None)
            
            if not mark_value or total is None:
                errors.append({**raw, "error": "Mark or total is null"})
                continue
                
            try:
                mark_value = float(mark_value)
                if mark_value < 0 or mark_value > total:
                    raise ValueError
            except ValueError as e:
                errors.append({**raw, "error": str(e)})
                continue
            
            mark_record = await self.mark_collection.find_one({"student_id": raw["student_id"],"course_id": course_id, "semester": semester})
            
            if mark_record:
                await self.mark_collection.update_one(
                    {"_id": mark_record["_id"]},
                    {"$set": {mark_type: mark_value}}
                )
            else:
                new_mark = {
                    "student_id": raw["student_id"],
                    "course_id": course_id,
                    mark_type: mark_value,
                    "semester": semester,
                }
                await self.mark_collection.insert_one(new_mark)
            updated.append(raw["student_id"])
            # Remove student_name from each row
        
        error_path=None
        if errors:
            error_path = file_path.replace(".csv", "_errors.csv")
            pd.DataFrame(errors).to_csv(error_path, index=False)
            
            
        return {"updated_count": len(updated),"failed_count": len(errors),"errors": errors, "error_file_path": error_path}
    async def get_marks(self, course_id: str, semester: int):
        if self.mark_collection is None:
            raise HTTPException(status_code=500, detail="Collection not initialized.")
        
        try:
            marks = await self.mark_collection.find({
                "course_id": course_id,
                "semester": semester
               
            }).to_list(length=1000)  # you can adjust limit as needed
            
            for mark in marks:
                mark["_id"] = str(mark["_id"])
                student=None
                student=await student_mgr.get_student_by_id(mark.get("student_id"))
                
                mark["student"]=student
            return marks
        except Exception as e:
            raise HTTPException(status_code=500, detail=str(e))


# latest code for total mark calculation 

    async def calculate_total_internal_marks(self, course_id: str, semester: int):
        if self.mark_collection is None:
            raise HTTPException(status_code=500, detail="Collection not initialized.")
        
        required_fields = ["first_internal", "second_internal", "assignment_1", "assignment_2", "class_performance"]
        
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
                e1_converted = (mark["first_internal"] / 25) * 10
                e2_converted = (mark["second_internal"] / 25) * 10
                internal_avg = (e1_converted + e2_converted) / 2

                total_mark = round(
                    internal_avg + mark["assignment_1"] + mark["assignment_2"] + mark["class_performance"], 2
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


marks_mgr = MarksMgr()