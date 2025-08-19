
from emes.services.student_services import student_mgr
async def process_student_csv(file_path: str, file_id: str):
    # app_logger.info(f'Background Process: Processing Student csv file')
    await student_mgr.process_student_csv(file_path, file_id)
    # app_logger.info(f'Background Process: Processing Student csv file completed')