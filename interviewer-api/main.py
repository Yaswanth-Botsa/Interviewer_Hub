from fastapi import FastAPI, Query
from typing import List
from models import Interviewer
from database import get_interviewers_by_skill

app = FastAPI()

@app.get("/")
def home():
    return {"message": "FastAPI + PostgreSQL is working!"}

@app.get("/search_interviewers", response_model=List[Interviewer])
def search_interviewers(skill: str = Query(..., description="Enter skill like 'data science', 'java', etc.")):
    return get_interviewers_by_skill(skill) 