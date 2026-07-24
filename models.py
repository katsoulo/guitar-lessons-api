from sqlalchemy import Column, Integer, String, ForeignKey, DateTime
from sqlalchemy.orm import relationship
from database import Base
from datetime import datetime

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
    #CASCADE:Αν διαγραφει το μαθημα,διαγράφονται και ολα τα enrollments του
    enrollments = relationship("Enrollment", back_populates = "lesson", cascade = "all, delete-orphan")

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

    enrollments = relationship("Enrollment", back_populates = "user", cascade = "all, delete-orphan") #cascade:Αν διαγραφει ο χρηστης διαγραφονταιι και οι εγγραφες του.

class Enrollment(Base):
    __tablename__ = "enrollments"

    id = Column(Integer, primary_key = True, index = True )
    user_id = Column(Integer, ForeignKey("users.id", ondelete = "CASCADE"), nullable = False)
    lesson_id = Column(Integer, ForeignKey("lessons.id"), nullable = False)
    enrolled_at = Column (DateTime, default = datetime.utcnow)

    #Σχεσεις
    user = relationship("User", back_populates = "enrollments")
    lesson = relationship("Lesson", back_populates = "enrollments")