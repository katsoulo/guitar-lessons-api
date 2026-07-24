from pydantic import BaseModel, ConfigDict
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

    model_config = ConfigDict(from_attributes = True)

#Schemass για μαθήματα

#ΔΗμιουργια μαθηματος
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

    model_config = ConfigDict( from_attributes = True)



#Schemas για χηστες και AUTH

#Εγγραφη χρήστη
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

    model_config = ConfigDict( from_attributes = True)

#Schemas για JWT tokens
class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None

#Enrollment schemas(εγγραφων)

#schema για αίτηση εγγραφης(Request) σε μαθημα
class EnrollmentCreate(BaseModel):
    lesson_id: int

#Schema για επιστροφη πληροφοριών εγγραφής
class EnrollmentResponse(BaseModel):
    id: int
    user_id: int
    lesson_id: int
    enrolled_at: datetime
    lesson: Optional[LessonResponse] = None #Επιστρεφει τις λεπτομεριες του μαθηματος

    model_config = ConfigDict(from_attributes = True)