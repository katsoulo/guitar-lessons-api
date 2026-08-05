from typing import List
from sqlalchemy.orm import Session
from fastapi import HTTPException, status
import models, schemas

def enroll_student(db: Session, user_id: int, lesson_id: int) -> models.Enrollment:

    #Ελεγχος αν υπαρχει τo μάθημα
    lesson = db.query(models.Lesson).filter(models.Lesson.id == lesson_id).first()
    if not lesson:
        raise HTTPException(status_code = status.HTTP_404_NOT_FOUND,detail = "Το μαθημα δεν βρέθηκε.")

    #Ελεγχος αν ο χρηστης είναι ήδη εγγεγραμμένος
    existing_enrollment = db.query(models.Enrollment).filter( models.Enrollment.user_id == user_id, models.Enrollment.lesson_id == lesson_id).first()

    if existing_enrollment:
        raise HTTPException(status_code = status.HTTP_400_BAD_REQUEST, detail = "Είστε ηδη εγγεγραμμένος σε αυτο το μάθημα")

    #Δημιουργία της εγγραφής
    new_enrollment = models.Enrollment(
        user_id = user_id,
        lesson_id = lesson_id
    )
    db.add(new_enrollment)
    db.commit()
    db.refresh(new_enrollment)

    return new_enrollment

def get_my_enrollements(db: Session, user_id: int) -> List[models.Enrollment]:
    #Επιστρέφει ολα τα μαθήματα που είναι γραμμένος ο χρηστης
    return db.query( models.Enrollment).filter(models.Enrollment.user_id == user_id).all()

def unenroll_student(db: Session, user_id: int, lesson_id: int):
    enrollment = db.query(models.Enrollment).filter( 
        models.Enrollment.user_id == user_id, 
        models.Enrollment.lesson_id == lesson_id).first()

    if not enrollment: 
        raise HTTPException(
            status_code = status.HTTP_404_NOT_FOUND, 
            detail = "Δεν βρέθηκε εγγραφή για το συγκεκριμένο μάθημα."
        )

    db.delete(enrollment)
    db.commit()
    return None
