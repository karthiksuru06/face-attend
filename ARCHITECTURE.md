# 🏗️ System Architecture

## Overview

FaceAttend is a full-stack web application that uses AI-powered face recognition to automate attendance tracking.

## High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        USER DEVICE                          │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐  │
│  │              Web Browser (Chrome/Edge)              │  │
│  │                                                     │  │
│  │  ┌──────────────────────────────────────────────┐  │  │
│  │  │         Next.js Frontend (Port 3000)         │  │  │
│  │  │                                              │  │  │
│  │  │  • React Components (TSX)                   │  │  │
│  │  │  • TailwindCSS Styling                      │  │  │
│  │  │  • Framer Motion Animations                 │  │  │
│  │  │  • WebRTC Camera Access                     │  │  │
│  │  │  • State Management (React Hooks)           │  │  │
│  │  └──────────────────────────────────────────────┘  │  │
│  │                        ↕                            │  │
│  │              HTTP/HTTPS REST API                    │  │
│  │         (JSON + Base64 Image Data)                  │  │
│  └─────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                           ↕
┌─────────────────────────────────────────────────────────────┐
│                      SERVER                                 │
│                                                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │        FastAPI Backend (Port 8000)                   │  │
│  │                                                      │  │
│  │  ┌────────────────────────────────────────────┐    │  │
│  │  │         API Endpoints (REST)               │    │  │
│  │  │  • /api/register                          │    │  │
│  │  │  • /api/recognize                         │    │  │
│  │  │  • /api/attendance                        │    │  │
│  │  │  • /api/auth/login                        │    │  │
│  │  └────────────────────────────────────────────┘    │  │
│  │                        ↕                            │  │
│  │  ┌────────────────────────────────────────────┐    │  │
│  │  │    Face Recognition Engine                 │    │  │
│  │  │  • face_recognition library                │    │  │
│  │  │  • OpenCV image processing                 │    │  │
│  │  │  • dlib facial landmarks                   │    │  │
│  │  │  • 128-D face encodings                    │    │  │
│  │  └────────────────────────────────────────────┘    │  │
│  │                        ↕                            │  │
│  │  ┌────────────────────────────────────────────┐    │  │
│  │  │      SQLAlchemy ORM Layer                  │    │  │
│  │  │  • Session management                      │    │  │
│  │  │  • Query building                          │    │  │
│  │  │  • Model definitions                       │    │  │
│  │  └────────────────────────────────────────────┘    │  │
│  │                        ↕                            │  │
│  │  ┌────────────────────────────────────────────┐    │  │
│  │  │      SQLite Database                       │    │  │
│  │  │  • users table                             │    │  │
│  │  │  • attendance table                        │    │  │
│  │  │  • admins table                            │    │  │
│  │  └────────────────────────────────────────────┘    │  │
│  │                                                      │  │
│  │  ┌────────────────────────────────────────────┐    │  │
│  │  │      File Storage                          │    │  │
│  │  │  • faces/ directory                        │    │  │
│  │  │  • User face images (JPEG)                 │    │  │
│  │  └────────────────────────────────────────────┘    │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

## Component Architecture

### Frontend Components Hierarchy

```
App (layout.tsx)
├── Navbar
│   ├── Logo
│   ├── Navigation Links
│   │   ├── Home
│   │   ├── Attendance
│   │   ├── Dashboard
│   │   └── Admin
│   └── Auth Status
│
├── Home Page (/)
│   ├── Hero Section
│   ├── Stats Cards
│   │   ├── Total Users
│   │   ├── Today's Attendance
│   │   └── Total Records
│   ├── Features Grid
│   └── How It Works
│
├── Attendance Page (/attendance)
│   ├── CameraView
│   │   ├── Video Element (WebRTC)
│   │   ├── Face Detection Overlay
│   │   ├── Processing Indicator
│   │   └── Capture Button
│   ├── Registration Modal
│   │   ├── Name Input
│   │   ├── Email Input
│   │   └── Submit Button
│   ├── Success Modal
│   └── Toast Notifications
│
├── Dashboard Page (/dashboard)
│   ├── Stats Cards
│   ├── Filters Section
│   │   ├── Name Search
│   │   ├── Date Filter
│   │   ├── Clear Button
│   │   └── Export CSV Button
│   └── Attendance Table
│       ├── Table Header
│       └── Table Rows (attendance records)
│
└── Admin Login Page (/admin/login)
    ├── Login Form
    │   ├── Username Input
    │   ├── Password Input
    │   └── Submit Button
    └── Toast Notifications
```

### Backend API Architecture

```
FastAPI Application (main.py)
│
├── Middleware Layer
│   ├── CORS Middleware
│   ├── Request Logging
│   └── Error Handling
│
├── API Endpoints
│   ├── Authentication Routes
│   │   └── POST /api/auth/login
│   │
│   ├── User Routes
│   │   ├── POST /api/register
│   │   ├── GET /api/users
│   │   └── DELETE /api/users/{id}
│   │
│   ├── Recognition Routes
│   │   └── POST /api/recognize
│   │
│   ├── Attendance Routes
│   │   ├── POST /api/attendance
│   │   ├── GET /api/attendance
│   │   └── GET /api/attendance/export/csv
│   │
│   └── Stats Routes
│       └── GET /api/stats
│
├── Business Logic Layer
│   ├── Face Recognition Utils
│   │   ├── encode_face()
│   │   ├── compare_faces()
│   │   ├── decode_base64_image()
│   │   └── save_face_image()
│   │
│   └── Authentication Utils
│       ├── create_access_token()
│       ├── verify_password()
│       ├── get_password_hash()
│       └── authenticate_admin()
│
├── Data Layer
│   ├── Database Models
│   │   ├── User
│   │   ├── Attendance
│   │   └── Admin
│   │
│   └── Pydantic Schemas
│       ├── UserCreate
│       ├── AttendanceResponse
│       └── RecognitionResult
│
└── Database Connection
    ├── SQLAlchemy Engine
    ├── Session Manager
    └── SQLite Database
```

## Data Flow Diagrams

### 1. User Registration Flow

```
┌────────────┐
│   User     │
└─────┬──────┘
      │
      │ 1. Opens attendance page
      ↓
┌──────────────────┐
│  Camera View     │
│  (Frontend)      │
└─────┬────────────┘
      │
      │ 2. Captures face
      ↓
┌──────────────────┐
│  videoFrame      │
│  To Base64       │
└─────┬────────────┘
      │
      │ 3. POST /api/recognize
      │    { image: "base64..." }
      ↓
┌──────────────────┐
│  Backend API     │
│  recognize()     │
└─────┬────────────┘
      │
      │ 4. Face not found
      ↓
┌──────────────────┐
│  Registration    │
│  Modal Opens     │
└─────┬────────────┘
      │
      │ 5. User enters name/email
      ↓
┌──────────────────┐
│  POST /register  │
│  { name, email,  │
│    image }       │
└─────┬────────────┘
      │
      │ 6. Process image
      ↓
┌──────────────────┐
│  Face Recognition│
│  encode_face()   │
└─────┬────────────┘
      │
      │ 7. Extract 128-D encoding
      ↓
┌──────────────────┐
│  Save to DB      │
│  + Save image    │
└─────┬────────────┘
      │
      │ 8. Return success
      ↓
┌──────────────────┐
│  Show Success    │
│  Message         │
└──────────────────┘
```

### 2. Attendance Marking Flow

```
┌────────────┐
│   User     │
└─────┬──────┘
      │
      │ 1. Captures face
      ↓
┌──────────────────┐
│  POST /recognize │
│  { image }       │
└─────┬────────────┘
      │
      │ 2. Extract face encoding
      ↓
┌──────────────────┐
│  Face Recognition│
│  encode_face()   │
└─────┬────────────┘
      │
      │ 3. Get all users from DB
      ↓
┌──────────────────┐
│  Query Users     │
│  with encodings  │
└─────┬────────────┘
      │
      │ 4. Compare encodings
      ↓
┌──────────────────┐
│  compare_faces() │
│  Find best match │
└─────┬────────────┘
      │
      ├──────── Match found? ────────┐
      │ Yes                          │ No
      ↓                              ↓
┌──────────────────┐      ┌──────────────────┐
│  POST /attendance│      │  Return not      │
│  { user_id,      │      │  recognized      │
│    name }        │      └──────────────────┘
└─────┬────────────┘
      │
      │ 5. Check if already marked today
      ↓
┌──────────────────┐
│  Query Attendance│
│  for today       │
└─────┬────────────┘
      │
      ├──────── Already marked? ─────┐
      │ No                           │ Yes
      ↓                              ↓
┌──────────────────┐      ┌──────────────────┐
│  Create Record   │      │  Return error    │
│  Save to DB      │      │  Already marked  │
└─────┬────────────┘      └──────────────────┘
      │
      │ 6. Return success
      ↓
┌──────────────────┐
│  Show Success    │
│  Animation       │
└──────────────────┘
```

### 3. Dashboard Data Flow

```
┌────────────┐
│   User     │
└─────┬──────┘
      │
      │ 1. Opens dashboard
      ↓
┌──────────────────┐
│  GET /api/stats  │
└─────┬────────────┘
      │
      │ 2. Query database
      ↓
┌──────────────────┐
│  Count queries:  │
│  • Total users   │
│  • Total records │
│  • Today's count │
└─────┬────────────┘
      │
      │ 3. Return stats
      ↓
┌──────────────────┐
│  Display Stats   │
│  Cards           │
└──────────────────┘
      │
      │ 4. GET /api/attendance
      ↓
┌──────────────────┐
│  Query records   │
│  with filters    │
└─────┬────────────┘
      │
      │ 5. Return records
      ↓
┌──────────────────┐
│  Display Table   │
└─────┬────────────┘
      │
      │ 6. User applies filter
      ↓
┌──────────────────┐
│  Re-fetch with   │
│  query params    │
└──────────────────┘
```

## Face Recognition Pipeline

```
┌─────────────────────────────────────────────────────────┐
│                  Input: Camera Frame                    │
└────────────────────┬────────────────────────────────────┘
                     │
                     │ 1. Capture video frame
                     ↓
┌─────────────────────────────────────────────────────────┐
│              Convert to Base64 String                   │
│  • Canvas API                                           │
│  • toDataURL('image/jpeg', 0.95)                        │
└────────────────────┬────────────────────────────────────┘
                     │
                     │ 2. Send to backend
                     ↓
┌─────────────────────────────────────────────────────────┐
│              Decode Base64 to Image Array               │
│  • base64.b64decode()                                   │
│  • PIL.Image.open()                                     │
│  • Convert to RGB numpy array                           │
└────────────────────┬────────────────────────────────────┘
                     │
                     │ 3. Detect faces
                     ↓
┌─────────────────────────────────────────────────────────┐
│           face_recognition.face_locations()             │
│  • Returns [(top, right, bottom, left), ...]           │
│  • Uses HOG (Histogram of Oriented Gradients)          │
└────────────────────┬────────────────────────────────────┘
                     │
                     │ 4. Face found?
                     ↓
┌─────────────────────────────────────────────────────────┐
│         face_recognition.face_encodings()               │
│  • Extract facial landmarks (68 points)                 │
│  • Generate 128-dimensional encoding                    │
│  • Uses deep learning model (dlib)                      │
└────────────────────┬────────────────────────────────────┘
                     │
                     │ 5. Compare with known faces
                     ↓
┌─────────────────────────────────────────────────────────┐
│        face_recognition.face_distance()                 │
│  • Calculate Euclidean distance                         │
│  • Distance = √(Σ(encoding1[i] - encoding2[i])²)      │
│  • Lower distance = better match                        │
└────────────────────┬────────────────────────────────────┘
                     │
                     │ 6. Find best match
                     ↓
┌─────────────────────────────────────────────────────────┐
│              Distance < Tolerance?                      │
│  • Default tolerance: 0.6                               │
│  • If yes: Match found                                  │
│  • If no: Unknown face                                  │
└────────────────────┬────────────────────────────────────┘
                     │
                     │ 7. Return result
                     ↓
┌─────────────────────────────────────────────────────────┐
│         { recognized: bool,                             │
│           name: string,                                 │
│           user_id: int,                                 │
│           confidence: float }                           │
└─────────────────────────────────────────────────────────┘
```

## Database Schema

```
┌─────────────────────────────────────┐
│            users                    │
├─────────────────────────────────────┤
│ id (PK)          INTEGER            │
│ name             VARCHAR UNIQUE     │
│ email            VARCHAR UNIQUE     │
│ face_encoding    TEXT (JSON)        │
│ image_path       VARCHAR            │
│ created_at       DATETIME           │
│ updated_at       DATETIME           │
└────────┬────────────────────────────┘
         │
         │ 1:N relationship
         │
         ↓
┌─────────────────────────────────────┐
│          attendance                 │
├─────────────────────────────────────┤
│ id (PK)          INTEGER            │
│ user_id (FK)     INTEGER            │
│ name             VARCHAR            │
│ date             VARCHAR            │
│ time             VARCHAR            │
│ timestamp        DATETIME           │
└─────────────────────────────────────┘

┌─────────────────────────────────────┐
│            admins                   │
├─────────────────────────────────────┤
│ id (PK)          INTEGER            │
│ username         VARCHAR UNIQUE     │
│ hashed_password  VARCHAR            │
│ created_at       DATETIME           │
└─────────────────────────────────────┘
```

## Security Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Frontend                             │
│                                                         │
│  ┌──────────────────────────────────────────────┐     │
│  │  User Login → Get JWT Token                  │     │
│  └────────────────────┬─────────────────────────┘     │
│                       │                               │
│                       │ Store in localStorage         │
│                       ↓                               │
│  ┌──────────────────────────────────────────────┐     │
│  │  Subsequent Requests                         │     │
│  │  Authorization: Bearer {token}               │     │
│  └────────────────────┬─────────────────────────┘     │
└───────────────────────┼─────────────────────────────────┘
                        │
                        │ HTTPS/HTTP
                        ↓
┌─────────────────────────────────────────────────────────┐
│                    Backend                              │
│                                                         │
│  ┌──────────────────────────────────────────────┐     │
│  │  CORS Middleware                             │     │
│  │  • Validate origin                           │     │
│  │  • Check allowed methods                     │     │
│  └────────────────────┬─────────────────────────┘     │
│                       ↓                               │
│  ┌──────────────────────────────────────────────┐     │
│  │  JWT Validation                              │     │
│  │  • Decode token                              │     │
│  │  • Verify signature                          │     │
│  │  • Check expiration                          │     │
│  └────────────────────┬─────────────────────────┘     │
│                       ↓                               │
│  ┌──────────────────────────────────────────────┐     │
│  │  Protected Endpoint                          │     │
│  │  • Require valid admin token                 │     │
│  │  • Execute operation                         │     │
│  └──────────────────────────────────────────────┘     │
└─────────────────────────────────────────────────────────┘
```

## Deployment Architecture

### Development

```
┌───────────────────────────────────────┐
│        Developer Machine              │
│                                       │
│  ┌─────────────────────────────────┐ │
│  │  Frontend (npm run dev)         │ │
│  │  http://localhost:3000          │ │
│  └─────────────────────────────────┘ │
│                                       │
│  ┌─────────────────────────────────┐ │
│  │  Backend (uvicorn --reload)     │ │
│  │  http://localhost:8000          │ │
│  └─────────────────────────────────┘ │
│                                       │
│  ┌─────────────────────────────────┐ │
│  │  SQLite Database                │ │
│  │  database/attendance.db         │ │
│  └─────────────────────────────────┘ │
└───────────────────────────────────────┘
```

### Docker Deployment

```
┌──────────────────────────────────────────────────────┐
│                Docker Host                           │
│                                                      │
│  ┌────────────────────────────────────────────┐    │
│  │          faceattend-network               │    │
│  │          (Bridge Network)                  │    │
│  │                                            │    │
│  │  ┌──────────────────────────────────┐     │    │
│  │  │  faceattend-frontend             │     │    │
│  │  │  • Node.js + Next.js             │     │    │
│  │  │  • Port 3000:3000                │     │    │
│  │  └──────────────────────────────────┘     │    │
│  │                                            │    │
│  │  ┌──────────────────────────────────┐     │    │
│  │  │  faceattend-backend              │     │    │
│  │  │  • Python + FastAPI              │     │    │
│  │  │  • Port 8000:8000                │     │    │
│  │  │  • Volume: database/             │     │    │
│  │  │  • Volume: faces/                │     │    │
│  │  └──────────────────────────────────┘     │    │
│  └────────────────────────────────────────────┘    │
└──────────────────────────────────────────────────────┘
```

---

This architecture provides a robust, scalable, and maintainable foundation for the Face Recognition Attendance System.
