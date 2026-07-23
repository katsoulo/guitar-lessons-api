from sqlalchemy.orm import Session
from fastapi import HTTPException, status

import models
import schemas
import security

def register_user(user_data: schemas.UserCreate, db: Session ):
    # Έλεγχος αν υπάρχει ήδη το email
    existing_user = db.query(models.User).filter(models.User.email == user_data.email).first()
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Το email χρησιμοποιείται ήδη."
        )

    #Ελεγχο αν υπάρχει ήδη το username
    existing_username = db.query(models.User).filter(models.User.username == user_data.username).first()
    if existing_username:
        raise HTTPException(
            status_code = status.HTTP_400_BAD_REQUEST,
            detail = "To username χρησιμποιείται ηδη."
        )

    #Κρυπτογράφηση κωδικού & δημιουργία χρήστη με username
        hashed_pwd = security.hash_password(user_data.password)
        new_user = models.User(username = user_data.username, email = user_data.email, hashed_password=hashed_pwd)
        
        db.add(new_user)
        db.commit()
        db.refresh(new_user)
        return new_user
    
    
#Επιστρέφειε τα στοιχει του συνδεμενου χρήστη
def get_user_profile(current_user: models.User):
    return current_user