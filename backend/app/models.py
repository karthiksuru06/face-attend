"""
Database models for the attendance system
"""
from sqlalchemy import Column, Integer, String, DateTime, LargeBinary, Text
from datetime import datetime
from .database import Base

class User(Base):
    """User model for storing registered faces"""
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, unique=True, index=True, nullable=False)
    email = Column(String, unique=True, index=True)
    face_encoding = Column(Text, nullable=False)  # Stored as JSON string
    image_path = Column(String)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

class Attendance(Base):
    """Attendance model for logging attendance records"""
    __tablename__ = "attendance"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, nullable=False)
    name = Column(String, nullable=False)
    date = Column(String, nullable=False)  # Format: YYYY-MM-DD
    time = Column(String, nullable=False)  # Format: HH:MM:SS
    timestamp = Column(DateTime, default=datetime.utcnow)

    def __repr__(self):
        return f"<Attendance {self.name} on {self.date} at {self.time}>"

class Admin(Base):
    """Admin model for authentication"""
    __tablename__ = "admins"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True, nullable=False)
    hashed_password = Column(String, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)
