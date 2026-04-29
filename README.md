# 🚀 Task Manager App 

A Task Manager application built using **Node.js, Express, MongoDB, and React**.
This project demonstrates backend API development, authentication, and frontend integration.

---

## 📌 Features

* 🔐 User Authentication (Signup & Login using JWT)
* 📝 Create, Read, Update, Delete (CRUD) Tasks
* 👤 User-specific tasks (each user sees only their tasks)
* 🌐 RESTful API design
* 📊 MongoDB database integration
* ⚡ React frontend for user interaction

---

## 🛠️ Tech Stack

### Backend

* Node.js
* Express.js
* MongoDB (Mongoose)
* JWT Authentication
* bcrypt (password hashing)

### Frontend

* React.js
* Fetch API

---

## 📂 Project Structure

```
task-manager/
│── server.js
│── models/
│── routes/
│── .env
│── package.json
│
│── client/
│    ├── src/
│    ├── public/
│    └── package.json
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone Repository

```
git clone https://github.com/adarsh1414/task-manager.git
cd task-manager
```

---

### 2️⃣ Install Backend Dependencies

```
npm install
```

---

### 3️⃣ Setup Environment Variables

Create a `.env` file in root:

```
PORT=3000
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret_key
```

---

### 4️⃣ Run Backend Server

```
node server.js
```

---

### 5️⃣ Run Frontend

```
cd client
npm install
npm start
```

---

## 🔑 API Endpoints

### Auth Routes

* `POST /signup` → Register user
* `POST /login` → Login & get token

### Task Routes (Protected)

* `POST /tasks` → Create task
* `GET /tasks` → Get all tasks
* `PUT /tasks/:id` → Update task
* `DELETE /tasks/:id` → Delete task

---

## 🔐 Authentication

* Uses **JWT (JSON Web Token)**
* Token must be sent in headers:

```
Authorization: YOUR_TOKEN
```

---

## 🧪 Testing

Use tools like:

* Postman (for API testing)
* MongoDB Compass (to view database)

---

## 📸 Screenshots (Optional)

*Add screenshots of your UI here to make it more attractive*

---

## 🚀 Future Improvements

* Add task deadlines & reminders
* Improve UI/UX design
* Add role-based authentication
* Deploy frontend & backend

---

## 📌 Resume Description

Built a full-stack Task Manager using Node.js, Express, MongoDB, and React.
Implemented JWT authentication, REST APIs, and user-specific task management.

---

## 👨‍💻 Author

Adarsh Gupta

---

## ⭐ If you like this project

Give it a ⭐ on GitHub!
