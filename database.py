from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base

#Δημιουργία της SQLite βάσης στο αρχείο sql_app.db
SQLALCHEMY_DATABASE_URL = "sqlite:///./guitar_academy.db"

engine = create_engine(
    SQLALCHEMY_DATABASE_URL,connect_args={"check_same_thread": False}
)

SessionLocal = sessionmaker( autocommit = False, autoflush = False, bind = engine )

Base = declarative_base()

#Dependency για να παίρνουμε το db session στα endpoints
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()