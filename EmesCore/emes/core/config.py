from dotenv import load_dotenv
import os 

load_dotenv()

DATABASE_URL=os.getenv("DATABASE_URL")
if  not DATABASE_URL:
    raise ValueError("DATABASE_URL is not Set in .env File")


class BaseConfig:
    def __init__(self):
        self.SECRET_KEY = os.getenv("SECRET_KEY")
        self.ALGORITHM = os.getenv("ALGORITHM", "HS256")
        self.ACCESS_TOKEN_EXPIRE_MINUTES = os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES",30)
        
        self.DATABASE_NAME = os.getenv("DATABASE_NAME", "emes_db")
        self.DATABASE_URL = os.getenv("DATABASE_URL")

        # self.UPLOADS_DIR = os.getenv("UPLOADS_DIR","./uploads")
        
        # self.LOG_LEVEL = os.getenv("LOG_LEVEL", "DEBUG")
        # self.LOG_DIR = os.getenv("LOG_DIR","./logs")
        # self.LOG_FILE = os.path.join(self.LOG_DIR,"app.log")
        
        
config = BaseConfig()