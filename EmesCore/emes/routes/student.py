# from fastapi import APIRouter
# from fastapi import FastAPI, HTTPException, Depends,status
# from emes.schemas.users import Student
# from emes.utils.utilities import util_mgr

# from emes.services.student_services import student_mgr
# router= APIRouter()

# def get_db():
#     return db

# @router.post("/createstudent")
# async def create_student(student: Student, db=Depends(get_db)):
#     student_data = student.dict(exclude_unset=True)

#     existing_student = await db["student"].find_one({"email": student_data["email"]})
#     if existing_student:
#         raise HTTPException(
#             status_code=409,
#             detail="Email already registered. Please use a different email."
#         )

#     try:
#         # Insert the student data into the MongoDB collection
#         res = await db["student"].insert_one(student_data)

#         if res.inserted_id:
#             student_data["id"] = str(res.inserted_id)
#             logging.info(f"Created student: {student_data}")
#             return JSONResponse(
#                 content={"message": "Student created successfully", "student": convert_objectid(student_data)},
#                 status_code=201
#             )
#         else:
#             raise HTTPException(
#                 status_code=500, detail="Failed to create student")

#     except PyMongoError as e:
#         logging.error(f"Error inserting student: {e}")
#         raise HTTPException(
#             status_code=500, detail="Error inserting student into the database")

# @router.post("/createstudent")
# async def create_student(student: Student):
#     try:
#         result= await student_mgr.add_student_to_db(student)
#         if not result.inserted_id:
#             raise HTTPException(
#                 status_code=500, detail="Failed to create student"
#             )
#         return {"message": "Student created successfully"}
#     except Exception as e:
#         raise e




import uuid
import os
from fastapi import APIRouter, BackgroundTasks, File, HTTPException, UploadFile, status
from emes.background_task.task import process_student_csv
from emes.schemas.users import Student
from emes.services.student_services import student_mgr
from emes.utils.utilities import PROGRESS_TRACKER

router = APIRouter()

@router.get("/")
async def get_students():
    try:
        student_data = await student_mgr.get_all_students()
        if not student_data:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="No students found"
            )
        return student_data
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error fetching students: {str(e)}"
        )

@router.post("/create/")
async def create_student(student: Student):
    try:
        # Add student to the database
        result = await student_mgr.add_student_to_db(student)
        
        # Ensure the result contains an inserted_id (this was changed in the StudentMgr)
        if 'inserted_id' not in result:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Failed to insert student into the database"
            )

        return {"message": "Student Added Successfully", "student_id": result['inserted_id']}
    except HTTPException as http_error:
        # Re-raise the HTTPException if it was raised during the process
        raise http_error
    except Exception as e:
        # Catch any other exceptions and return a generic error
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error creating student: {str(e)}"
        )
        
        
@router.post("/upload/")
async def upload_students(background_tasks: BackgroundTasks, file: UploadFile = File(...)):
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

    PROGRESS_TRACKER[file_id] = {
        "progress": 0,
        "status": "processing",
        "error_file": None,
        "total": 0,
        "processed": 0,
        "successfull": 0,
        "failed":0
    }

    background_tasks.add_task(process_student_csv, file_path, file_id)
    return {"message": "File is saved for processing"}
