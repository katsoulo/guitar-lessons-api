from pydantic import BaseModel
from typing import Optional
from datetime import datetime

#Schemas για καθηγητες
class InstructorCreate(BaseModel):
    name: str
    bio: Optional[str] = None


#Schema επιστροφη δεδομένων καθηγητη
#κληρονομει το ονομα και το bio και προσθετει το μοναδικο id
class InstructorResponse(InstructorCreate):
    id: int

    class Config:
        #Επιτρέπει στην Pydantic να μετατρέπει αυτόματα τα αντικείμενα
        #του SQLAlchemy ORM σε JSON responses
        from_attributes = True

#Schemass για μαθήματα
class LessonCreate(BaseModel):
    title: str
    description: str
    difficulty: str
    duration_minutes: Optional[int] = None
    video_url: Optional[str] = None
    instructor_id: Optional[int] = None

class LessonResponse(LessonCreate):
    id: int         #μοναδικο id μαθηματος
    #Επιστρεφει πληρη στοιχεια καθηγητη
    instructor: Optional[InstructorResponse] = None

    class Config:
        #Επιτρέπει τη χρήση SQLAlchemy μοντέλων απευθείας στα FastAPI responses
        from_attributes = True



#Schemas για χηστες και AUTH
class UserCreate(BaseModel):
    username: str
    email: str
    password: str
    role: str = "student"

class UserResponse(BaseModel):
    id: int
    username: str
    email: str
    role: str

    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None

#Enrollment schemas

#schema για αίτηση εγγραφης(Request) σε μαθημα
class EnrollmentCreate(BaseModel):
    lesson_id: int

#Schema για επιστροφη πληροφοριών εγγραφής
class EnrollmentResponse(BaseModel):
    id: int
    user_id: int
    lesson_id: int
    enrolled_at: datetime
    lesson: LessonResponse #Επιστρεφει τις λεπτομεριες του μαθηματος

class Config:
    from_attributes = True