from fastapi import APIRouter, HTTPException, UploadFile, File, Depends
from emes.db.database import DatabaseConnection
from emes.schemas.auth import UserLogin
from emes.utils.hash import hash_password
from datetime import timedelta
from emes.services.user_services import user_mgr
from emes.utils.hash import verify_password
from emes.core.config import config



router = APIRouter()


@router.post("/login/")
async def login(form_data: UserLogin):

    try:
        token,role, status = await user_mgr.verify_user_login(form_data)
        if status == "Inactive":
            return {"status": status, "message": "Account is Inactive!! Password should be changed"}
        
        if not token:
            raise HTTPException(status_code=401, detail="Invalid credentials")
        return {"access_token": token, "token_type": "bearer", "role": role,"message": "Login successful"}

    except Exception as e:
        raise (e)

@router.post("/change-password/")
async def change_password(form_data: UserLogin):
    try:
        result = await user_mgr.change_password(form_data.password, form_data.email)
        if not result:
            raise HTTPException(status_code=401, detail="Password change failed")
        return {"message": "Password changed successfully"}
    except Exception as e:
        raise (e)

