"""
Pydantic schemas for request/response validation
"""
from pydantic import BaseModel, EmailStr
from typing import Optional
from datetime import datetime

class UserCreate(BaseModel):
    """Schema for creating a new user"""
    name: str
    email: Optional[str] = None

class UserResponse(BaseModel):
    """Schema for user response"""
    id: int
    name: str
    email: Optional[str]
    created_at: datetime

    class Config:
        from_attributes = True

class AttendanceCreate(BaseModel):
    """Schema for creating attendance record"""
    user_id: int
    name: str
    date: str
    time: str

class AttendanceResponse(BaseModel):
    """Schema for attendance response"""
    id: int
    user_id: int
    name: str
    date: str
    time: str
    timestamp: datetime

    class Config:
        from_attributes = True

class RecognitionResult(BaseModel):
    """Schema for face recognition result"""
    recognized: bool
    name: Optional[str] = None
    user_id: Optional[int] = None
    confidence: Optional[float] = None

class LoginRequest(BaseModel):
    """Schema for admin login"""
    username: str
    password: str

class Token(BaseModel):
    """Schema for JWT token"""
    access_token: str
    token_type: str
