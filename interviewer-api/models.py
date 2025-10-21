from pydantic import BaseModel

class Interviewer(BaseModel):
    name: str
    contact: str
    skill: str