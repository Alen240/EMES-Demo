from datetime import datetime
from fastapi import HTTPException, status
from emes.db.database import DatabaseConnection
from emes.schemas.questions import QuestionPaper
from bson import ObjectId


class QuestionPaperMgr:
    def __init__(self):
        self.db = None
        self.question_paper_collection = None

    async def initialize(self):
        """Initialize database connection and collection reference"""
        self.db = DatabaseConnection()
        await self.db.connect()  # Assuming you have a connect method in DatabaseConnection
        self.question_paper_collection = await self.db.get_collection("question_papers")

    async def add_question_paper_to_db(self, question_paper: QuestionPaper):
        if self.question_paper_collection is None:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="Database not initialized.")
        try:
            question_paper_data = question_paper.dict()
            question_paper_data["created_at"] = datetime.now()
            question_paper_data["updated_at"] = datetime.now()
            result = await self.question_paper_collection.insert_one(question_paper_data)
            return result
        except Exception as e:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="Database error: " + str(e))

    async def check_question_paper_exists(self, question_paper_id: str):
        if self.question_paper_collection is None:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="Database not initialized.")
        try:
            question_paper_object_id = ObjectId(question_paper_id)
            existing_question_paper = await self.question_paper_collection.find_one({"_id": question_paper_object_id})
            return existing_question_paper
        except Exception as e:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="Database error: " + str(e))

    async def update_question_paper_in_db(self, question_paper_id: str, question_paper: QuestionPaper):
        if self.question_paper_collection is None:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="Database not initialized.")

        try:
            existing_question_paper = await self.check_question_paper_exists(question_paper_id)
            if not existing_question_paper:
                raise HTTPException(
                    status_code=status.HTTP_404_NOT_FOUND, detail="Question Paper not found")

            question_paper_data = question_paper.dict()
            question_paper_data["updated_at"] = datetime.now()
            result = await self.question_paper_collection.update_one(
                {"_id": ObjectId(question_paper_id)},
                {"$set": question_paper_data}
            )

            return result
        except Exception as e:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="Database error: " + str(e))

    async def get_all_question_papers(self):
        if self.question_paper_collection is None:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="Database not initialized.")

        try:
            question_paper_cursor = self.question_paper_collection.find()
            question_paper_data = []
            async for question_paper in question_paper_cursor:
                question_paper["_id"] = str(question_paper["_id"])
                question_paper_data.append(question_paper)
            return question_paper_data
        except Exception as e:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="Database error: " + str(e))

    async def get_question_paper_by_id(self, question_paper_id: str):
        if self.question_paper_collection is None:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="Database not initialized.")
        try:
            question_paper = await self.question_paper_collection.find_one({"_id": ObjectId(question_paper_id)})
            if question_paper:
                question_paper["_id"] = str(question_paper["_id"])
            return question_paper
        except Exception as e:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="Database error: " + str(e))

    async def delete_question_paper_in_db(self, question_paper_id: str):
        if self.question_paper_collection is None:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="Database not initialized.")

        try:
            question_paper_object_id = ObjectId(question_paper_id)
            result = await self.question_paper_collection.delete_one({"_id": question_paper_object_id})
            return result
        except Exception as e:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="Database error: " + str(e))


# Initialize the manager class
question_paper_mgr = QuestionPaperMgr()
