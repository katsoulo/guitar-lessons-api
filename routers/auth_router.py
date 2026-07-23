from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session
from database import get_db
from security import get_current_user
from services import auth_service

import models
import schemas
import security

router = APIRouter(
    prefix = "/auth",
    tags = ["Authentications"] 
)

@router.post("/register", response_model=schemas.UserResponse, summary="Εγγραφή νέου χρήστη")
def register_user(user_data: schemas.UserCreate, db: Session = Depends(get_db)):
    #Eλεγχος αν υπάρχει ήδη το email
    existing_user = db.query(models.User).filter(models.User.email == user_data.email).first()
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Το email χρησιμοποιείται ήδη."
        )

    #Ελεγχος αν υπάρχχει το username
    existing_username = db.query(models.User).filter(models.User.username == user_data.username).first()
    if existing_username:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Το username χρησιμοποιείται ήδη."
        )
    
    #Κρυπτογράφηση κωδικού & δημιουργία χρήστη με username
    hashed_pwd = security.hash_password(user_data.password)
    new_user = models.User(username = user_data.username, email = user_data.email, hashed_password=hashed_pwd)
    
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return new_user

def get_user_profile( current_user: models.User):
    return current_user

@router.post("/login", response_model=schemas.Token, summary="Σύνδεση χρήστη (Login)")
def login_user(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    # Αναζήτηση χρήστη βάσει email (το OAuth2Form χρησιμοποιεί το πεδίο username)
    user = db.query(models.User).filter(models.User.email == form_data.username).first()
    
    if not user or not security.verify_password(form_data.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Λάθος email ή κωδικός πρόσβασης.",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    # Δημιουργία JWT Token
    access_token = security.create_access_token(data={"sub": user.email})
    return {"access_token": access_token, "token_type": "bearer"}

#Προφίλ συνδεμένου χρήστη
@router.get("/me", response_model = schemas.UserResponse, summary = "Προφίλ συνδεμένου χρηστη")
def get_my_profile( current_user: models.User = Depends(get_current_user)):
    #Επιστρεφει τα στοιχεία συνδεμένου χρηστη βαση JTW token
    return auth_service.get_user_profile(current_user)
