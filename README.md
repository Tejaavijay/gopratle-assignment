# GoPratle Requirement Posting Assignment

## 🚀 Overview
This project is a full-stack requirement posting flow built using Next.js (frontend) and Node.js + Express + MongoDB (backend).

It allows users to create event requirements dynamically based on selected categories like Event Planner, Performer, or Crew.

---

## 🛠 Tech Stack
- Frontend: Next.js, Tailwind CSS
- Backend: Node.js, Express.js
- Database: MongoDB Atlas
- HTTP Client: Axios

---

## 📌 Features

### Step 1: Event Basics
- Event Name
- Event Type
- Date
- Location
- Venue (optional)
- Category Selection (Planner / Performer / Crew)

### Step 2: Dynamic Fields
- Fields change based on selected category:
  - Planner → Budget, Guest Count
  - Performer → Performance Type, Duration
  - Crew → Role, Number of People

### Step 3: Submission
- Sends data to backend API
- Stores data in MongoDB
- Categorized under selected type

---

## ⚙️ How to Run Locally

### Backend
```bash
cd backend
npm install
node server.js