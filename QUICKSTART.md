# 🚀 Quick Start Guide

Get your Face Recognition Attendance System up and running in 5 minutes!

## ⚡ Quick Setup (TL;DR)

### Backend
```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

### Access
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **API Docs**: http://localhost:8000/docs

## 📝 Step-by-Step Guide

### 1️⃣ Backend Setup (Python)

Open a terminal in the project root:

```bash
# Navigate to backend
cd backend

# Create virtual environment (optional but recommended)
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Start the server
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

**Expected Output**:
```
INFO:     Uvicorn running on http://0.0.0.0:8000 (Press CTRL+C to quit)
INFO:     Started reloader process
INFO:     Started server process
INFO:     Waiting for application startup.
INFO:     Application startup complete.
```

✅ Backend is ready at **http://localhost:8000**

### 2️⃣ Frontend Setup (Node.js)

Open a **NEW terminal** in the project root:

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

**Expected Output**:
```
  ▲ Next.js 14.2.0
  - Local:        http://localhost:3000
  - Ready in 2.5s
```

✅ Frontend is ready at **http://localhost:3000**

## 🎯 First Steps

### 1. Open the Application
Visit **http://localhost:3000** in your browser (Chrome or Edge recommended)

### 2. Register Your First User
1. Click **"Start Attendance"**
2. Allow camera permissions
3. Position your face in the frame
4. Click **"Capture & Recognize"**
5. You'll be prompted to register (since you're new)
6. Enter your name and click **"Register"**

### 3. Mark Attendance
1. Capture your face again
2. You should be recognized this time
3. Attendance will be marked automatically!

### 4. View Dashboard
1. Click **"View Dashboard"** in the navigation
2. See your attendance record
3. Filter by date or search by name

### 5. Admin Features (Optional)
1. Click **"Admin"** in the navigation
2. Login with:
   - Username: `admin`
   - Password: `admin123`
3. Export attendance data as CSV

## 🎥 Camera Permissions

If the camera doesn't work:

### Chrome/Edge:
1. Click the 🔒 icon in the address bar
2. Allow camera access
3. Refresh the page

### Firefox:
1. Click the 🔒 icon in the address bar
2. Remove camera block
3. Refresh the page

## 🐛 Common Issues

### Issue: `pip install` fails for face_recognition
**Solution**: Install dlib first
```bash
pip install cmake
pip install dlib
pip install face_recognition
```

### Issue: Camera shows black screen
**Solution**:
- Check if another app is using the camera
- Try a different browser
- Restart your browser

### Issue: Port already in use
**Solution**: Change the port
```bash
# Backend - use port 8001
uvicorn app.main:app --reload --port 8001

# Frontend - use port 3001
npm run dev -- -p 3001
```

Then update `frontend/.env.local`:
```
NEXT_PUBLIC_API_URL=http://localhost:8001
```

### Issue: Face recognition not working
**Solution**:
- Ensure good lighting
- Face the camera directly
- Keep face in the detection frame
- Try re-registering with a clearer image

## 📱 Testing the App

### Test User Registration
1. Go to Attendance page
2. Capture face → Register as "John Doe"
3. Capture again → Should recognize "John Doe"

### Test Attendance Marking
1. Mark attendance for John Doe
2. Try marking again → Should show "already marked today"
3. Check Dashboard → Should see the record

### Test Admin Features
1. Login as admin
2. Export CSV → Should download file
3. View all records

## 🎨 Default Admin Credentials

- **Username**: `admin`
- **Password**: `admin123`

⚠️ **Important**: Change these in production by editing `backend/.env`

## 📊 What Gets Created

When you run the app for the first time:

- ✅ `backend/database/attendance.db` - SQLite database
- ✅ `backend/faces/` - Stored face images
- ✅ Default admin user in database

## 🛑 Stopping the Servers

### Backend
Press `CTRL+C` in the backend terminal

### Frontend
Press `CTRL+C` in the frontend terminal

## 🔄 Restarting After First Setup

Next time you want to run the app:

**Terminal 1 (Backend)**:
```bash
cd backend
venv\Scripts\activate  # if using venv
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

**Terminal 2 (Frontend)**:
```bash
cd frontend
npm run dev
```

That's it! No need to reinstall dependencies.

## 🎓 Learning Resources

- **FastAPI Docs**: https://fastapi.tiangolo.com/
- **Next.js Docs**: https://nextjs.org/docs
- **face_recognition**: https://github.com/ageitgey/face_recognition

## 💡 Pro Tips

1. **Better Recognition**: Register multiple face angles for better accuracy
2. **Good Lighting**: Use natural or bright lighting for best results
3. **Face Position**: Keep face centered in the detection frame
4. **Browser**: Chrome and Edge have the best webcam support
5. **Virtual Environment**: Always use a venv for Python projects

## 🎉 You're All Set!

Your Face Recognition Attendance System is now running!

Need help? Check the full **README.md** for detailed documentation.

---

**Happy Coding! 👨‍💻👩‍💻**
