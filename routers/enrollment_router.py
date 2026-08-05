from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session
from typing import List

import database, schemas, models
from services import enrollment_service
from security import get_current_user

router = APIRouter(
    prefix = "/enrollments",
    tags = ["Enrollments"]
)

@router.post("/", response_model = schemas.EnrollmentResponse, status_code = status.HTTP_201_CREATED, summary = "Εγγραφή σε μάθημα")
def enroll_to_lesson(
    enroll_data: schemas.EnrollmentCreate,
    db: Session = Depends(database.get_db),
    current_user: models.User = Depends(get_current_user)
):
    return enrollment_service.enroll_student(
        db = db,
        user_id = current_user.id,
        lesson_id = enroll_data.lesson_id
    )


@router.get("/me", response_model = List[schemas.EnrollmentResponse], summary = "Προβολή των εγγραφών μου")
def read_my_enrollments(
    db: Session = Depends(database.get_db),
    current_user: models.User = Depends(get_current_user)
):
    return enrollment_service.get_my_enrollements(db = db, user_id = current_user.id)

@router.delete("/{enrollment_id}", status_code = status.HTTP_204_NO_CONTENT, summary = "Ακύρωση εγγραφής")
def unenroll_from_lesson(
    enrollment_id: int,
    db: Session = Depends(database.get_db),
    current_user: models.User = Depends(get_current_user)
):
    return enrollment_service.unenroll_student(
        db = db,
        user_id = current_user.id,
        lesson_id = enrollment_id
    )