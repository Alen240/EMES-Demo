from fastapi import APIRouter, HTTPException, status

from emes.schemas.program import Program
from emes.services.program_services import program_mgr


router = APIRouter()


@router.post("/create/")
async def create_program(program: Program):
    try:
        result = await program_mgr.add_program_to_db(program)
        if not result.inserted_id:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Failed to insert program into the database",
            )
        return {"message": "Program Added Successfully"}
    except Exception as e:
        raise (e)


@router.put("/{program_id}/")
async def update_program(program_id: str, program: Program):
    try:
        result = await program_mgr.update_program_in_db(program_id, program)
        if result.modified_count == 0:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Program not found",
            )
        return {"message": "Program Updated Successfully"}
    except Exception as e:
        raise (e)

@router.get("/")
async def get_programs():
    try:
        program_data = await program_mgr.get_all_programs()
        return program_data
    except Exception as e:
        raise (e)

@router.delete("/{program_id}/")
async def delete_program(program_id: str):
    try:
        result = await program_mgr.delete_program_in_db(program_id)
        if not result.deleted_count == 1:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Program not found",
            )
        return {"message": "Program Deleted Successfully"}
    except Exception as e:
        raise (e)