"""
Main FastAPI application for Face Recognition Attendance System
"""
from fastapi import FastAPI, HTTPException, Depends, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, StreamingResponse
from sqlalchemy.orm import Session
from datetime import datetime, timedelta
from typing import List, Optional
import json
import os
import csv
import io

from .database import get_db, init_db, engine
from .models import User, Attendance, Admin
from .schemas import (
    UserCreate, UserResponse, AttendanceCreate, AttendanceResponse,
    RecognitionResult, LoginRequest, Token
)
from .face_recognition_utils import (
    decode_base64_image, encode_face, compare_faces
)
from .auth import (
    authenticate_admin, create_access_token, get_current_admin,
    create_default_admin, ACCESS_TOKEN_EXPIRE_MINUTES
)

# Initialize FastAPI app
app = FastAPI(
    title="Face Recognition Attendance API",
    description="Backend API for face recognition attendance system",
    version="1.0.0"
)

# CORS middleware configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Create faces directory if it doesn't exist
FACES_DIR = "faces"
os.makedirs(FACES_DIR, exist_ok=True)

# Database directory
DB_DIR = "database"
os.makedirs(DB_DIR, exist_ok=True)

@app.on_event("startup")
async def startup_event():
    """Initialize database and create default admin on startup"""
    init_db()
    db = next(get_db())
    create_default_admin(db)
    db.close()

@app.get("/")
async def root():
    """Root endpoint"""
    return {
        "message": "Face Recognition Attendance API",
        "version": "1.0.0",
        "status": "running"
    }

@app.post("/api/auth/login", response_model=Token)
async def login(login_data: LoginRequest, db: Session = Depends(get_db)):
    """Admin login endpoint"""
    admin = authenticate_admin(login_data.username, login_data.password, db)
    if not admin:
        raise HTTPException(status_code=401, detail="Incorrect username or password")

    access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = create_access_token(
        data={"sub": admin.username}, expires_delta=access_token_expires
    )
    return {"access_token": access_token, "token_type": "bearer"}

@app.post("/api/register", response_model=UserResponse)
async def register_user(
    name: str,
    email: Optional[str] = None,
    image: str = None,
    db: Session = Depends(get_db)
):
    """
    Register a new user with face encoding

    Args:
        name: User's name
        email: User's email (optional)
        image: Base64 encoded image
    """
    # Check if user already exists
    existing_user = db.query(User).filter(User.name == name).first()
    if existing_user:
        raise HTTPException(status_code=400, detail="User with this name already exists")

    if email:
        existing_email = db.query(User).filter(User.email == email).first()
        if existing_email:
            raise HTTPException(status_code=400, detail="User with this email already exists")

    try:
        # Decode the image
        img_array = decode_base64_image(image)

        # Encode the face
        face_encoding = encode_face(img_array)

        if face_encoding is None:
            raise HTTPException(status_code=400, detail="No face detected in the image")

        # Save the image
        image_filename = f"{name.replace(' ', '_')}_{datetime.now().strftime('%Y%m%d%H%M%S')}.jpg"
        image_path = os.path.join(FACES_DIR, image_filename)

        from .face_recognition_utils import save_face_image
        save_face_image(img_array, image_path)

        # Create new user
        new_user = User(
            name=name,
            email=email,
            face_encoding=json.dumps(face_encoding),
            image_path=image_path
        )

        db.add(new_user)
        db.commit()
        db.refresh(new_user)

        return new_user

    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error processing image: {str(e)}")

@app.post("/api/recognize", response_model=RecognitionResult)
async def recognize_face(image: str, db: Session = Depends(get_db)):
    """
    Recognize a face from an image

    Args:
        image: Base64 encoded image
    """
    try:
        # Decode the image
        img_array = decode_base64_image(image)

        # Encode the face
        face_encoding = encode_face(img_array)

        if face_encoding is None:
            return RecognitionResult(recognized=False)

        # Get all known users
        users = db.query(User).all()

        if not users:
            return RecognitionResult(recognized=False)

        # Compare with known faces
        known_encodings = [user.face_encoding for user in users]
        is_match, match_index, confidence = compare_faces(
            known_encodings,
            json.dumps(face_encoding)
        )

        if is_match:
            matched_user = users[match_index]
            return RecognitionResult(
                recognized=True,
                name=matched_user.name,
                user_id=matched_user.id,
                confidence=confidence
            )

        return RecognitionResult(recognized=False)

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error recognizing face: {str(e)}")

@app.post("/api/attendance", response_model=AttendanceResponse)
async def mark_attendance(
    user_id: int,
    name: str,
    db: Session = Depends(get_db)
):
    """
    Mark attendance for a recognized user

    Args:
        user_id: User ID
        name: User name
    """
    now = datetime.now()
    date_str = now.strftime("%Y-%m-%d")
    time_str = now.strftime("%H:%M:%S")

    # Check if attendance already marked today
    existing_attendance = db.query(Attendance).filter(
        Attendance.user_id == user_id,
        Attendance.date == date_str
    ).first()

    if existing_attendance:
        raise HTTPException(
            status_code=400,
            detail=f"Attendance already marked for {name} today at {existing_attendance.time}"
        )

    # Create new attendance record
    new_attendance = Attendance(
        user_id=user_id,
        name=name,
        date=date_str,
        time=time_str
    )

    db.add(new_attendance)
    db.commit()
    db.refresh(new_attendance)

    return new_attendance

@app.get("/api/attendance", response_model=List[AttendanceResponse])
async def get_attendance(
    date: Optional[str] = None,
    name: Optional[str] = None,
    limit: int = 100,
    db: Session = Depends(get_db)
):
    """
    Get attendance records with optional filters

    Args:
        date: Filter by date (YYYY-MM-DD)
        name: Filter by name
        limit: Maximum number of records to return
    """
    query = db.query(Attendance)

    if date:
        query = query.filter(Attendance.date == date)

    if name:
        query = query.filter(Attendance.name.contains(name))

    attendance_records = query.order_by(Attendance.timestamp.desc()).limit(limit).all()

    return attendance_records

@app.get("/api/users", response_model=List[UserResponse])
async def get_users(db: Session = Depends(get_db)):
    """Get all registered users"""
    users = db.query(User).all()
    return users

@app.delete("/api/users/{user_id}")
async def delete_user(
    user_id: int,
    db: Session = Depends(get_db),
    current_admin: Admin = Depends(get_current_admin)
):
    """Delete a user (admin only)"""
    user = db.query(User).filter(User.id == user_id).first()

    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    # Delete associated attendance records
    db.query(Attendance).filter(Attendance.user_id == user_id).delete()

    # Delete user image if exists
    if user.image_path and os.path.exists(user.image_path):
        os.remove(user.image_path)

    db.delete(user)
    db.commit()

    return {"message": f"User {user.name} deleted successfully"}

@app.get("/api/attendance/export/csv")
async def export_attendance_csv(
    date: Optional[str] = None,
    db: Session = Depends(get_db),
    current_admin: Admin = Depends(get_current_admin)
):
    """
    Export attendance records as CSV (admin only)

    Args:
        date: Filter by date (YYYY-MM-DD)
    """
    query = db.query(Attendance)

    if date:
        query = query.filter(Attendance.date == date)

    attendance_records = query.order_by(Attendance.timestamp.desc()).all()

    # Create CSV in memory
    output = io.StringIO()
    writer = csv.writer(output)

    # Write header
    writer.writerow(["ID", "Name", "Date", "Time", "Timestamp"])

    # Write data
    for record in attendance_records:
        writer.writerow([
            record.id,
            record.name,
            record.date,
            record.time,
            record.timestamp.strftime("%Y-%m-%d %H:%M:%S")
        ])

    # Create response
    output.seek(0)
    filename = f"attendance_{date if date else 'all'}_{datetime.now().strftime('%Y%m%d')}.csv"

    return StreamingResponse(
        iter([output.getvalue()]),
        media_type="text/csv",
        headers={"Content-Disposition": f"attachment; filename={filename}"}
    )

@app.get("/api/stats")
async def get_stats(db: Session = Depends(get_db)):
    """Get attendance statistics"""
    total_users = db.query(User).count()
    total_attendance = db.query(Attendance).count()

    today = datetime.now().strftime("%Y-%m-%d")
    today_attendance = db.query(Attendance).filter(Attendance.date == today).count()

    return {
        "total_users": total_users,
        "total_attendance": total_attendance,
        "today_attendance": today_attendance
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
