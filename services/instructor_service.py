from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
import models
import schemas

#Επιστρεφει όλους τους καθηγητές
def get_all_instructors(db: Session):
    return db.query( models.Instructor).all()

#Επιστρέφει ενα καθηγητή βάση ID ή 404.
def get_instructor_by_id(db: Session, instructor_id: int):
    instructor = db.query( models.Instructor).filter( models.Instructor.id == instructor_id).first()
    if not instructor:
        raise HTTPException(
            status_code = status.HTTP_404_NOT_FOUND,
            detail = f"Ο καθηγητής με ID {instructor_id} δεν βρέθηκε!"
        )

    return instructor

#Δημιουργεί ένα καθηγητη
def create_instructor( db: Session, instructor_data: schemas.InstructorCreate):
    db_instructor = models.Instructor(
        name = instructor_data.name,
        bio = instructor_data.bio
    )

    db.add(db_instructor)
    db.commit()
    db.refresh(db_instructor)
    return db_instructor

#Ενημερωνει τα στοιχεία ενός καθηγητη
def update_instructor( db: Session, instructor_id: int, instructor_data: schemas.InstructorCreate):
    db_instructor = get_instructor_by_id( db, instructor_id)

    db_instructor.name = instructor_data.name
    db_instructor.bio = instructor_data.bio

    db.commit()
    db.refresh(db_instructor)
    return db_instructor
    

#Διαγράφει εναν καθηγητή
def delete_instructor( db: Session, instructor_id: int):
    db_instructor = get_instructor_by_id(db, instructor_id)

    db.delete(db_instructor)
    db.commit()
    return {"message": f"Ο καθηγητής με ID {instructor_id} διαγραφηκε επιτυχώς"}
    