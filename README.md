# 👤 FaceAttend - Face Recognition Attendance System

A complete full-stack face recognition attendance application with real-time face detection, automatic attendance marking, and a beautiful modern UI.

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat&logo=next.js)
![FastAPI](https://img.shields.io/badge/FastAPI-0.109-009688?style=flat&logo=fastapi)
![Python](https://img.shields.io/badge/Python-3.8+-3776AB?style=flat&logo=python)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-38B2AC?style=flat&logo=tailwind-css)
![License](https://img.shields.io/badge/license-MIT-blue.svg)

## ✨ Features

### 🧠 Core Features
- **Real-time Face Recognition** - Instant face detection and recognition using advanced AI
- **Automatic Attendance Marking** - Marks attendance automatically when a known face is recognized
- **User Registration** - Easy registration flow for new users with face capture
- **Unknown Face Detection** - Prompts registration when an unknown person is detected
- **SQLite Database** - Reliable local storage for user data and attendance records

### 💻 Tech Stack
- **Frontend**: Next.js 14, React 18, TypeScript, TailwindCSS, Framer Motion
- **Backend**: FastAPI (Python), OpenCV, face_recognition library
- **Database**: SQLite
- **AI**: face_recognition, opencv-python

### 🎨 UI Features
- Modern, clean, and responsive design
- Smooth animations with Framer Motion
- Real-time camera feed with face detection overlay
- Toast notifications for user feedback
- Modal dialogs for registration and success messages
- Beautiful gradient backgrounds and card layouts
- Minimalist white theme with soft blue accents

### 📊 Dashboard Features
- View all attendance records in a table
- Search by name or filter by date
- Real-time statistics (total users, today's attendance, total records)
- Export attendance data as CSV (admin only)
- Responsive design for all screen sizes

### 🔐 Admin Features
- Secure admin login with JWT authentication
- Export attendance data as CSV
- Delete users (admin only)
- Protected routes for admin operations

## 📁 Project Structure

```
attendance app/
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py                 # FastAPI application
│   │   ├── database.py             # Database configuration
│   │   ├── models.py               # SQLAlchemy models
│   │   ├── schemas.py              # Pydantic schemas
│   │   ├── auth.py                 # Authentication utilities
│   │   └── face_recognition_utils.py  # Face recognition logic
│   ├── database/                   # SQLite database storage
│   ├── faces/                      # Stored face images
│   ├── requirements.txt            # Python dependencies
│   └── .env                        # Environment variables
│
└── frontend/
    ├── app/
    │   ├── layout.tsx              # Root layout
    │   ├── page.tsx                # Home page
    │   ├── globals.css             # Global styles
    │   ├── attendance/
    │   │   └── page.tsx            # Attendance page
    │   ├── dashboard/
    │   │   └── page.tsx            # Dashboard page
    │   └── admin/
    │       └── login/
    │           └── page.tsx        # Admin login page
    ├── components/
    │   ├── Button.tsx              # Reusable button component
    │   ├── Card.tsx                # Card component
    │   ├── CameraView.tsx          # Camera component
    │   ├── Modal.tsx               # Modal dialog
    │   ├── Navbar.tsx              # Navigation bar
    │   └── Toast.tsx               # Toast notifications
    ├── lib/
    │   ├── api.ts                  # API client
    │   └── utils.ts                # Utility functions
    ├── types/
    │   └── index.ts                # TypeScript types
    ├── package.json                # Node dependencies
    ├── tsconfig.json               # TypeScript config
    ├── tailwind.config.ts          # Tailwind configuration
    └── .env.local                  # Environment variables
```

## 🚀 Getting Started

### Prerequisites

- **Python 3.8+** installed
- **Node.js 18+** and npm installed
- **Webcam** for face capture
- **Git** (optional)

### Backend Setup

1. **Navigate to the backend directory**:
   ```bash
   cd backend
   ```

2. **Create a virtual environment** (recommended):
   ```bash
   python -m venv venv

   # On Windows
   venv\Scripts\activate

   # On macOS/Linux
   source venv/bin/activate
   ```

3. **Install Python dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

   > **Note**: Installing `face_recognition` may take a few minutes as it includes dlib and other dependencies.

4. **Configure environment variables** (optional):
   Edit the `.env` file in the `backend/` directory:
   ```
   DATABASE_URL=sqlite:///./database/attendance.db
   SECRET_KEY=your-secret-key-change-in-production
   ALGORITHM=HS256
   ACCESS_TOKEN_EXPIRE_MINUTES=30
   ADMIN_USERNAME=admin
   ADMIN_PASSWORD=admin123
   ```

5. **Run the FastAPI server**:
   ```bash
   uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
   ```

   The backend API will be available at: **http://localhost:8000**

   API documentation (Swagger UI): **http://localhost:8000/docs**

### Frontend Setup

1. **Open a new terminal** and navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. **Install Node dependencies**:
   ```bash
   npm install
   ```

3. **Configure environment variables** (optional):
   Edit the `.env.local` file in the `frontend/` directory:
   ```
   NEXT_PUBLIC_API_URL=http://localhost:8000
   ```

4. **Run the Next.js development server**:
   ```bash
   npm run dev
   ```

   The frontend will be available at: **http://localhost:3000**

## 📖 Usage Guide

### 1. Home Page
- Visit **http://localhost:3000**
- View system statistics (total users, today's attendance, total records)
- Click **"Start Attendance"** to mark attendance
- Click **"View Dashboard"** to see attendance records

### 2. Mark Attendance
- Navigate to the **Attendance** page
- Allow camera permissions when prompted
- Position your face in the detection frame
- Click **"Capture & Recognize"**
- If recognized, attendance will be marked automatically
- If not recognized, you'll be prompted to register

### 3. Register New User
- When an unknown face is detected, a registration modal appears
- Enter your full name (required)
- Enter your email (optional)
- Click **"Register"** to save your face data
- You can now mark attendance in future sessions

### 4. View Dashboard
- Navigate to the **Dashboard** page
- View all attendance records in a table
- Search by name or filter by date
- Click **"Export CSV"** to download attendance data (requires admin login)

### 5. Admin Login
- Click **"Admin"** in the navigation bar
- Use default credentials:
  - **Username**: `admin`
  - **Password**: `admin123`
- After login, you can export CSV and delete users

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/login` - Admin login

### Users
- `POST /api/register` - Register new user with face encoding
- `GET /api/users` - Get all registered users
- `DELETE /api/users/{user_id}` - Delete user (admin only)

### Face Recognition
- `POST /api/recognize` - Recognize face from image

### Attendance
- `POST /api/attendance` - Mark attendance
- `GET /api/attendance` - Get attendance records (with filters)
- `GET /api/attendance/export/csv` - Export attendance as CSV (admin only)

### Stats
- `GET /api/stats` - Get system statistics

## 🎨 Customization

### Change Theme Colors
Edit `frontend/tailwind.config.ts`:
```typescript
colors: {
  primary: {
    500: '#your-color',
    600: '#your-darker-color',
    // ...
  },
}
```

### Adjust Face Recognition Tolerance
Edit `backend/app/face_recognition_utils.py`:
```python
def compare_faces(known_encodings, unknown_encoding, tolerance=0.6):
    # Lower tolerance = stricter matching (0.5-0.6 recommended)
    # Higher tolerance = more lenient matching
```

### Change Admin Credentials
Edit `backend/.env`:
```
ADMIN_USERNAME=your_username
ADMIN_PASSWORD=your_password
```

## 🛡️ Security Features

- **JWT Authentication** for admin routes
- **Password Hashing** using bcrypt
- **CORS Protection** configured for frontend origin
- **Input Validation** using Pydantic schemas
- **Error Handling** with appropriate HTTP status codes

## 📊 Database Schema

### Users Table
- `id` - Primary key
- `name` - User's full name (unique)
- `email` - User's email (optional, unique)
- `face_encoding` - Face encoding as JSON string
- `image_path` - Path to stored face image
- `created_at` - Registration timestamp
- `updated_at` - Last update timestamp

### Attendance Table
- `id` - Primary key
- `user_id` - Foreign key to users
- `name` - User's name
- `date` - Date (YYYY-MM-DD)
- `time` - Time (HH:MM:SS)
- `timestamp` - Full timestamp

### Admins Table
- `id` - Primary key
- `username` - Admin username (unique)
- `hashed_password` - Bcrypt hashed password
- `created_at` - Creation timestamp

## 🐛 Troubleshooting

### Camera Not Working
- Ensure you've granted camera permissions in your browser
- Check if another application is using the camera
- Try a different browser (Chrome/Edge recommended)

### Face Recognition Not Accurate
- Ensure good lighting conditions
- Face the camera directly
- Try adjusting the tolerance in `face_recognition_utils.py`
- Re-register if needed with better face samples

### Backend Installation Issues
- If `face_recognition` fails to install, install `dlib` first:
  ```bash
  pip install cmake
  pip install dlib
  pip install face_recognition
  ```
- On Windows, you may need Visual Studio Build Tools

### Frontend Build Errors
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again
- Clear Next.js cache: `rm -rf .next`

## 🚀 Production Deployment

### Backend Deployment
1. Change `SECRET_KEY` in `.env` to a secure random string
2. Use a production WSGI server like Gunicorn
3. Set up HTTPS with SSL certificates
4. Use PostgreSQL instead of SQLite for better scalability
5. Configure proper CORS origins

### Frontend Deployment
1. Build the production bundle: `npm run build`
2. Deploy to Vercel, Netlify, or your hosting provider
3. Update `NEXT_PUBLIC_API_URL` to your production backend URL

## 📝 License

This project is licensed under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 💡 Future Enhancements

- Multi-face detection and recognition
- Attendance reports and analytics
- Email notifications
- Mobile app
- Cloud deployment
- Face mask detection
- Live attendance feed
- Attendance geofencing
- Integration with existing HR systems

## 📧 Support

For issues, questions, or suggestions, please open an issue on GitHub.

---

Built with ❤️ using Next.js, FastAPI, and face_recognition

**Happy Coding! 🎉**
