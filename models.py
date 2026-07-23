from sqlalchemy import Column, Integer, String, ForeignKey
from sqlalchemy.orm import relationship
from database import Base

#Πίνακας καθηγητών
class Instructor(Base):
    __tablename__ = "instructors"

    id = Column( Integer, primary_key = True, index = True)
    name = Column( String, nullable = False)
    bio = Column(String, nullable = True)

    #Σχέση: Ένας καθηγητής πολλά μαθήματα
    lessons = relationship( "Lesson", back_populates = "instructor")




#Πινακας μαθημάτων
class Lesson(Base):
    __tablename__ = "lessons"

    id = Column( Integer, primary_key=True, index=True)
    title = Column(String, nullable = False)
    description = Column(String, nullable = False)
    difficulty = Column(String, nullable = False) #Begginer, Intermediate, Advanced
    duration_minutes = Column( Integer, nullable = True)
    video_url = Column(String, nullable = True)

    #Foreign Key Σύνδεση με τον ίνακα των instructor
    instructor_id = Column( Integer, ForeignKey("instructors.id"), nullable = True)

    #Σχέση με τον καθηγητή
    instructor = relationship( "Instructor", back_populates = "lessons")

#Πινακας Χρηστών
class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key = True, index = True)
    username = Column( String, unique = True, index = True, nullable = False)
    email = Column( String, unique = True, index = True, nullable = False)
    hashed_password = Column (String, nullable = False)
    role = Column(String, default = "student")  #student ή admin