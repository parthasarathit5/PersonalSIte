from datetime import datetime
from pydantic import BaseModel, ConfigDict, EmailStr, Field


class ContactCreate(BaseModel):
    name: str = Field(min_length=2, max_length=120)
    email: EmailStr
    subject: str = Field(min_length=3, max_length=200)
    message: str = Field(min_length=10, max_length=4000)


class ContactOut(BaseModel):
    id: int
    name: str
    email: EmailStr
    subject: str
    message: str
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)


class ContactSubmitResponse(BaseModel):
    delivered: bool
    id: int
    message: str


class HealthResponse(BaseModel):
    status: str
    service: str

