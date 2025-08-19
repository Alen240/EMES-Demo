from datetime import datetime, timedelta
from jose import jwt
from emes.core.config import config


def create_access_token(data: dict, expires_delta: timedelta):
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.now() + expires_delta
    else:
        expire = datetime.now() + timedelta(minutes=15)
    to_encode.update({"exp": expire})
    if config.SECRET_KEY is None:
            raise ValueError("SECRET_KEY is not set in the config.")
    return jwt.encode(to_encode, config.SECRET_KEY, algorithm=config.ALGORITHM)



# from datetime import datetime, timedelta
# from jose import jwt, JWTError
# from fastapi import Depends, HTTPException, status
# from fastapi.security import OAuth2PasswordBearer
# import logging
# from emes.core.config import config

# # ✅ Define OAuth2PasswordBearer to handle token authentication
# oauth2_scheme = OAuth2PasswordBearer(tokenUrl="token")

# def create_access_token(data: dict, expires_delta: timedelta):
#     to_encode = data.copy()
#     expire = datetime.now() + (expires_delta if expires_delta else timedelta(minutes=15))
#     to_encode.update({"exp": expire})

#     if config.SECRET_KEY is None:
#         raise ValueError("SECRET_KEY is not set in the config.")

#     return jwt.encode(to_encode, config.SECRET_KEY, algorithm=config.ALGORITHM)


# def decode_jwt(token: str):
#     try:
#         payload = jwt.decode(token, config.SECRET_KEY, algorithms=[config.ALGORITHM])
#         return payload
#     except JWTError:
#         logging.error("JWT decoding failed")
#         return None

# async def get_current_user(token: str = Depends(oauth2_scheme)):
#     logging.debug(f"Received token: {token}")

#     payload = decode_jwt(token)  
#     if payload is None:
#         raise HTTPException(status_code=401, detail="Invalid token")

#     user_id = payload.get("user_id")
#     if not user_id:
#         logging.error("Invalid token: user_id not found.")
#         raise HTTPException(status_code=401, detail="Invalid token")

#     logging.debug(f"Authenticated user ID: {user_id}")
#     return {"id": user_id}
# async def get_current_user(token: str = Depends(oauth2_scheme)):
#     logging.debug(f"Received token: {token}")

#     payload = decode_jwt(token)  
#     if payload is None:
#         logging.error("Token is invalid or expired.")
#         raise HTTPException(status_code=401, detail="Invalid token")

#     user_id = payload.get("user_id")
#     if not user_id:
#         logging.error("Invalid token: No user_id found.")
#         raise HTTPException(status_code=401, detail="Invalid token")

#     logging.info(f"Authenticated user ID: {user_id}")
#     return {"id": user_id}
