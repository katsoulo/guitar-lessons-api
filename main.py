from fastapi import FastAPI
import models
from database import engine
from routers import lessons, instructors, auth

#Δημιυργία πινάκων στη βάση
models.Base.metadata.create_all( bind = engine)

app = FastAPI( title = "Guitar Academy API")

#Σύνδεση των router
app.include_router(lessons.router)
app.include_router(instructors.router)
app.include_router(auth.router)

@app.get("/", summary = "Αρχική σελίδα")
def home():
    return {"message": "Καλώς ήρθες στο Guitar Academy API"}