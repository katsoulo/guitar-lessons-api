from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import models
from database import engine
from routers import auth_router, instructors_router, lessons_router, enrollment_router

#Δημιυργία πινάκων στη βάση
models.Base.metadata.create_all( bind = engine)

app = FastAPI( title = "Guitar Academy API")

origins = [
    "http://localhost",
    "http://localhost:3000",  # Συνήθως React / Next.js
    "http://localhost:5173", 
]

app.add_middleware(
    CORSMiddleware,
    allow_origins = origins,
    allow_credentials = True,
    allow_methods = ["*"],
    allow_headers = ["*"],
)

#Σύνδεση των router
app.include_router(lessons_router.router)
app.include_router(instructors_router.router)
app.include_router(auth_router.router)
app.include_router(enrollment_router.router)

@app.get("/", summary = "Αρχική σελίδα")
def home():
    return {"message": "Καλώς ήρθες στο Guitar Academy API"}