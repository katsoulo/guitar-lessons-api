from passlib.context import CryptContext
from datetime import datetime, timedelta
from jose import jwt, JWTError
from fastapi import Depends,HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from sqlalchemy.orm import Session

import database
import models
import schemas

#Ρυθμισεις για το Hashing των κωδικών
pwd_context = CryptContext(schemes = ["bcrypt"], deprecated = "auto")

#Μυστικό κλειδί για JWT Token
SECRET_KEY = "super_secret_guitar_academy_key_change_me!"
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60

oauth2_scheme = OAuth2PasswordBearer( tokenUrl="auth/login")

def hash_password(password: str) -> str:
    #Μετατροπη κωδικού σε κρυπτογραφημένο(hashed)
    return pwd_context.hash(password)

def verify_password(plain_password: str, hased_password: str) -> bool:
    #Επαληθευση αν ταιριαζε ο κωδικος με το hash στη ΒΔ
    return pwd_context.verify(plain_password, hased_password)

def create_access_token( data: dict) -> str:
    #Δημιουργεί ενα JWT TOKEN με χρονο λήξης
    to_encode = data.copy()
    expire = datetime.utcnow() + timedelta( minutes = ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, SECRET_KEY, algorithm = ALGORITHM)

#Επαληθευση Χρηστη
def get_current_user(
    token: str = Depends(oauth2_scheme),
    db: Session = Depends(database.get_db)
) -> models.User:
    credentials_exception = HTTPException(
        status_code = status.HTTP_401_UNAUTHORIZED,
        detail = "Λάθος credentials",
        headers = {"WWW-Authenticate": "Bearer"},
    ) 

    try:
        #Αποκρυπτογράφηση του token
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        email: str = payload.get("sub")
        if email is None:
            raise credentials_exception
        token_data = schemas.TokenData(email=email)
    except JWTError:
        raise credentials_exception

    user = db.query(models.User).filter(models.User.email == token_data.email).first()

    #Aν δεν βρεθεί ο χρηστης
    if user is None:
        raise credentials_exception
    return user

#Επιτρέπει πρόσβασ μονο σε ADMIN.Επιστέφει error 403 Forbidden αν ειναι student.
def get_current_admin_user(
        current_user: models.User = Depends(get_current_user)
) -> models.User:
    if current_user.role != "admin":
        raise HTTPException(
            status_code = status.HTTP_403_FORBIDDEN,
            detail = "Απαιτείται ρόλος admin!"
        )
    return current_user