# College Attendance App

A cross-platform mobile app to manage college attendance using geofencing for Android and iOS. Includes student/teacher registration, geofenced classroom tracking, admin dashboard, export features, encrypted location data, and privacy controls.

## Tech Stack
- **Frontend:** React Native (Expo)
- **Backend:** Node.js + Express
- **Database:** MongoDB (cloud)
- **Location/Geofencing:** Expo Location, Geofencing API
- **Admin Panel:** Simple React web app

## Features
- Student/Teacher registration/login
- Teachers/Admins can set classroom locations (lat, long, radius) and timings for each subject
- Location-based auto-attendance during scheduled class times
- Alert on student exit during class
- Attendance records stored in database
- Admin dashboard for teachers: view, export, manage
- Privacy: Location access only during scheduled classes, encrypt location data, permission requests for GPS
- Simple user-friendly UI

---
## Directory Structure
- `/app`:
    - Mobile code (React Native)
- `/server`:
    - Backend API (Node.js)
- `/admin`:
    - Admin panel (React web app)

Start code placement with the directory and file map.