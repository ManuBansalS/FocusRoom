# 🚀 FocusRoom

**FocusRoom** is a full-stack productivity tracking application designed to help users manage focus sessions, monitor work time, and analyze productivity through an interactive dashboard.

The project follows a scalable **full-stack architecture** using modern industry technologies including **React**, **NestJS**, **TypeScript**, and **MongoDB Atlas**.

---

## 🧠 Project Goal

FocusRoom aims to provide users with a distraction-free environment where they can:

* Track focused work sessions
* Manage tasks efficiently
* Monitor productivity analytics
* Improve daily work consistency

---

## 🏗️ Tech Stack

### Frontend (Client)

* React
* TypeScript
* Tailwind CSS
* Vite

### Backend (Server)

* NestJS
* TypeScript
* MongoDB Atlas
* Mongoose
* REST APIs

---

## 📁 Project Structure

```
FocusRoom/
│
├── Client/        # React Frontend
│
├── server/        # NestJS Backend
│
├── LISCENCE
|
└── README.md
```

---

## ⚙️ Backend Setup (NestJS Server)

### 1️⃣ Navigate to server folder

```
cd server
```

---

### 2️⃣ Install Dependencies

```
npm install
```

Packages used:

```
npm install @nestjs/mongoose mongoose
npm install @nestjs/config
npm install bcrypt
npm install -D @types/bcrypt
```

---

### 3️⃣ Environment Variables

Create a `.env` file inside `server/`

```
MONGO_URI=your_mongodb_atlas_connection_string
```

---

### 4️⃣ Run Backend Server

```
npm run start:dev
```

Server runs on:

```
http://localhost:3000
```

---

## 💻 Frontend Setup (React Client)

### 1️⃣ Navigate to client folder

```
cd Client
```

---

### 2️⃣ Install Dependencies

```
npm install
```

Main libraries used:

```
npm install react-router-dom
npm install axios
npm install tailwindcss
```

---

### 3️⃣ Run Frontend

```
npm run dev
```

Frontend runs on:

```
http://localhost:5173
```

---

## 🗄️ Database Setup (MongoDB Atlas)

1. Create MongoDB Atlas account
2. Create cluster (Free Tier)
3. Create database user
4. Allow network access (IP Whitelist)
5. Copy connection string
6. Add it to backend `.env` file

---

## ✅ Implemented Features

### Frontend

* Login Page UI
* Responsive Layout Setup

### Backend

* NestJS Project Setup
* MongoDB Atlas Connection
* User Module Architecture
* User Schema Creation
* CRUD APIs
* RESTful Route Design

---

## 🔄 API Endpoints

| Method | Endpoint     | Description    |
| ------ | ------------ | -------------- |
| POST   | `/users`     | Create User    |
| GET    | `/users`     | Get All Users  |
| GET    | `/users/:id` | Get User by ID |
| PATCH  | `/users/:id` | Update User    |
| DELETE | `/users/:id` | Delete User    |

---

## 🚀 Running Full Project

### Start Backend

```
cd server
npm run start:dev
```

### Start Frontend

```
cd Client
npm run dev
```

---

## 📌 Future Enhancements

* JWT Authentication
* Focus Session Tracking
* Productivity Dashboard
* Analytics Visualization
* Role-based Access
* Deployment (Docker + Cloud)

---

## 👨‍💻 Author

**Manu Bansal**

* GitHub: https://github.com/ManuBansalS
* Project: FocusRoom

---

## ⭐ Contribution

Contributions, issues, and feature requests are welcome!

---

## 📄 License

This project is licensed under the MIT License.
