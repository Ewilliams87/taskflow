# TaskFlow

TaskFlow is a full-stack task management application built with **React (frontend)** and **Express + Node.js (backend)**.  
It allows users to create, track, and manage tasks with priority and due dates.

---

## 🚀 Features
- 🔑 User authentication (login/logout)
- 📝 Create, update, and delete tasks
- 🎯 Task priorities (Low / Medium / High)
- ⏳ Due date tracking
- ⚡ Full-stack architecture (React + Express + MySQL/MongoDB)
- 📡 REST API backend
- 🎨 Modern responsive UI

---

## 📂 Project Structure
```
taskflow/
│
├── frontend/     # React app (Vite or CRA)
├── backend/      # Express/Node.js server
├── .gitignore
├── README.md
└── package.json
```

---

## 🛠️ Installation & Setup

### 1. Clone the repository
```sh
git clone https://github.com/YOUR_USERNAME/taskflow.git
cd taskflow
```

### 2. Install dependencies
Frontend:
```sh
cd frontend
npm install
```

Backend:
```sh
cd ../backend
npm install
```

### 3. Environment variables
Create `.env` files inside `frontend/` and `backend/` with your configuration. Example for backend:
```
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASS=password
DB_NAME=taskflow
```

### 4. Run the project
Run backend:
```sh
cd backend
npm run dev
```

Run frontend:
```sh
cd ../frontend
npm run dev
```

---

## 📡 API Endpoints (Backend)
- `POST /api/login` – User login  
- `GET /api/tasks` – Get all tasks  
- `POST /api/tasks` – Create a new task  
- `PUT /api/tasks/:id` – Update a task  
- `DELETE /api/tasks/:id` – Delete a task  

---

## 🌐 Deployment
- **Frontend:** Vercel / Netlify / Render  
- **Backend:** Render / Railway / Heroku  
- **Database:** MySQL / MongoDB Atlas  

---

## 📸 Screenshots
_Add screenshots of your dashboard UI and task form here._  

---

## 📄 License
This project is licensed under the MIT License.

---

## 👨‍💻 Author
**Eric Williams**  

