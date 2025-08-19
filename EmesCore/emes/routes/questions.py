# from fastapi import APIRouter, HTTPException, status

# from emes.schemas.questions import QuestionPaper
# from emes.services.question_services import question_paper_mgr


# router = APIRouter()


# @router.post("/create/")
# async def create_question_paper(question_paper: QuestionPaper):
#     try:
#         result = await question_paper_mgr.add_question_paper_to_db(question_paper)
#         if not result.inserted_id:
#             raise HTTPException(
#                 status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
#                 detail="Failed to insert question paper into the database",
#             )
#         return {"message": "Question Paper Added Successfully"}
#     except Exception as e:
#         raise (e)


# @router.put("/{question_paper_id}/")
# async def update_question_paper(question_paper_id: str, question_paper: QuestionPaper):
#     try:
#         result = await question_paper_mgr.update_question_paper_in_db(question_paper_id, question_paper)
#         if result.modified_count == 0:
#             raise HTTPException(
#                 status_code=status.HTTP_404_NOT_FOUND,
#                 detail="Question Paper not found",
#             )
#         return {"message": "Question Paper Updated Successfully"}
#     except Exception as e:
#         raise (e)

# @router.get("/")
# async def get_question_papers():
#     try:
#         question_paper_data = await question_paper_mgr.get_all_question_papers()
#         return question_paper_data
#     except Exception as e:
#         raise (e)

# @router.delete("/{question_paper_id}/")
# async def delete_question_paper(question_paper_id: str):
#     try:
#         result = await question_paper_mgr.delete_question_paper_in_db(question_paper_id)
#         if not result.deleted_count == 1:
#             raise HTTPException(
#                 status_code=status.HTTP_404_NOT_FOUND,
#                 detail="Question Paper not found",
#             )
#         return {"message": "Question Paper Deleted Successfully"}
#     except Exception as e:
#         raise (e)


from fastapi import APIRouter, HTTPException, status
from emes.schemas.questions import QuestionPaper
from emes.services.question_services import question_paper_mgr

router = APIRouter()

@router.post("/create/")
async def create_question_paper(question_paper: QuestionPaper):
    try:
        # Ensure the questions field is a list
        if not isinstance(question_paper.questions, list) or not all(isinstance(q, str) for q in question_paper.questions):
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Questions must be a list of strings",
            )

        # Call the service method to add question paper to the database
        result = await question_paper_mgr.add_question_paper_to_db(question_paper)
        if not result.inserted_id:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Failed to insert question paper into the database",
            )
        return {"message": "Question Paper Added Successfully"}
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error creating question paper: {str(e)}"
        )

@router.put("/{question_paper_id}/")
async def update_question_paper(question_paper_id: str, question_paper: QuestionPaper):
    try:
        # Ensure the questions field is a list
        if not isinstance(question_paper.questions, list) or not all(isinstance(q, str) for q in question_paper.questions):
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Questions must be a list of strings",
            )

        # Update question paper in the database
        result = await question_paper_mgr.update_question_paper_in_db(question_paper_id, question_paper)
        if result.modified_count == 0:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Question Paper not found",
            )
        return {"message": "Question Paper Updated Successfully"}
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error updating question paper: {str(e)}"
        )

@router.get("/")
async def get_question_papers():
    try:
        # Retrieve all question papers from the database
        question_paper_data = await question_paper_mgr.get_all_question_papers()
        return question_paper_data
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error retrieving question papers: {str(e)}"
        )

@router.delete("/{question_paper_id}/")
async def delete_question_paper(question_paper_id: str):
    try:
        # Delete question paper from the database
        result = await question_paper_mgr.delete_question_paper_in_db(question_paper_id)
        if result.deleted_count == 0:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Question Paper not found",
            )
        return {"message": "Question Paper Deleted Successfully"}
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error deleting question paper: {str(e)}"
        )
