
from fastapi import APIRouter, File, Form, HTTPException, UploadFile
from emes.services.marks_services import marks_mgr
import os
import uuid



router = APIRouter()

@router.post("/upload/")
async def upload_marks(
    course_id: str = Form(...),
    mark_type: str = Form(...),
    batch_id: str = Form(...),
    semester: int = Form(...),
    file: UploadFile = File(...)
):
    if not file.filename or not file.filename.endswith((".csv", ".xlsx")):
        raise HTTPException(
            status_code=400, detail="Only CSV or Excel files are supported"
        )
        
    BASE_DIR = os.path.dirname(os.path.abspath(__file__))
    UPLOADS_DIR = os.path.join(BASE_DIR, "..", "uploads")
    UPLOADS_DIR = os.path.abspath(UPLOADS_DIR)
    
    os.makedirs(UPLOADS_DIR, exist_ok=True)
    
    file_id = uuid.uuid4().hex
    filename = f"{file_id}_{file.filename}"
    file_path = os.path.join(UPLOADS_DIR, filename)

    with open(file_path, "wb") as f:
        content = await file.read()
        f.write(content)
    try:
        result = await marks_mgr.import_marks_to_db(file_path,course_id, mark_type, batch_id, semester)
        return result
    except Exception as e:
        raise e
# Newly Updated code below
@router.get("/")
async def get_marks(course_id: str, semester: int):
   
    try:
        marks = await marks_mgr.get_marks(course_id, semester)
        return marks
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    
    
# Total Mark Calculation ongoing

@router.post("/marks/calculate-total")
async def calculate_total_internal_marks_route(course_id: str, semester: int):
    return await marks_mgr.calculate_total_internal_marks(course_id, semester)



@router.get("/total")
async def get_total_marks(course_id: str, semester: int):
    try:
        # Call to the service method to calculate the total marks
        total_marks_data = await marks_mgr.calculate_total_internal_marks(course_id, semester)
        return total_marks_data
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
