from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

import models
import schemas
from database import get_db

router = APIRouter(
    prefix = "/instructors",    #ολα τα endpoints ξεκινάνε "/instructos"
    tags = ["Instructors"]      #ομαδοποιηση των endpoints στο SWAGGERUI
)

#Προσθήκη νεου καθηγητή
@router.post("/", response_model = schemas.InstructorResponse, summary = "Προσθήκη καθηγητή")
def create_instructor( instructor: schemas.InstructorCreate, db: Session = Depends(get_db)):
    #Μετατροπη δεδομενων Pydantic σε αντικειμενο SQLAlchemy Model
    db_instructor = models.Instructor(name = instructor.name, bio = instructor.bio)
    db.add(db_instructor)
    db.commit()
    db.refresh(db_instructor)
    return db_instructor

#Ληψη όλων των καθηγητών
@router.get("/", response_model = list[schemas.InstructorResponse], summary = "Λήψη ολων των καθηγητών")
def get_all_instructors( db: Session = Depends(get_db)):
    #query SELECT * FROM instructors
    return db.query(models.Instructor).all()