
from contextlib import asynccontextmanager
from fastapi import FastAPI
from emes.core.config import config
from fastapi.middleware.cors import CORSMiddleware
from emes.routes import marks, student,faculty,program,course,admin,user,auth,batch,questions,addmarks
from emes.db.database import DatabaseConnection
from emes.services.program_services import program_mgr
from emes.services.course_services import course_mgr
from emes.services.student_services import student_mgr
from emes.services.faculty_services import faculty_mgr
from emes.services.batch_services import batch_mgr
from emes.services.question_services import question_paper_mgr
from emes.services.mapping_services import mapping_mgr
from emes.services.user_services import user_mgr
from emes.services.marks_services import marks_mgr
from emes.services.AddMarks_services import add_marks_mgr



db = DatabaseConnection()

@asynccontextmanager
async def lifespan(app: FastAPI):
    await db.connect()
    await program_mgr.initialize()
    await course_mgr.initialize()
    await student_mgr.initialize()
    await faculty_mgr.initialize()
    await batch_mgr.initialize()
    await mapping_mgr.initialize()
    await user_mgr.initialize()
    await question_paper_mgr.initialize()
    await marks_mgr.initialize()
    await add_marks_mgr.initialize()
    
    yield
    db.close()

app = FastAPI(lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"], 
    allow_credentials=True,
    allow_methods=["*"], 
    allow_headers=["*"], 
)

app.include_router(auth.router, prefix="/auth", tags=["Authentication"])
app.include_router(admin.router, prefix="/admin", tags=["Admin"])
app.include_router(program.router, prefix="/program", tags=["Program"])
app.include_router(course.router, prefix="/course", tags=["Course"])

app.include_router(student.router, prefix="/students", tags=["Student"])
app.include_router(faculty.router, prefix="/faculty", tags=["Faculty"])
app.include_router(questions.router,prefix="/question",tags=["Questions"])
app.include_router(batch.router, prefix="/batch", tags=["Batch"])
app.include_router(user.router, prefix="/user", tags=["User"])
app.include_router(marks.router, prefix="/marks", tags=["Marks"])
app.include_router(addmarks.router, prefix="/addmarks", tags=["Add Marks"])
# app.include_router(auth.router, prefix="/auth", tags=["Authentication"])


@app.get("/")
async def root():
    return {"message": "Welcome to the Examination Mark Entry System (EMES) Backend"}