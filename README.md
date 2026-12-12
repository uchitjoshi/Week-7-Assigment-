# 🚀 Collaborative To-Do REST API

<p align="center">

  **A RESTful API for Managing and Organizing Tasks**

  Built with Node.js, Express.js, MongoDB, and Mongoose.

</p>

<p align="center">

  ![Node.js](https://img.shields.io/badge/Node.js-Backend-green?logo=node.js)
  ![Express](https://img.shields.io/badge/Express.js-Framework-black?logo=express)
  ![MongoDB](https://img.shields.io/badge/MongoDB-Database-green?logo=mongodb)
  ![Mongoose](https://img.shields.io/badge/Mongoose-ODM-red)
  ![Postman](https://img.shields.io/badge/Postman-API%20Testing-orange?logo=postman)

</p>

---

## 📌 Project Overview

The **Collaborative To-Do REST API** is a backend application developed to manage tasks using RESTful API principles. It allows users to create, view, update, and delete tasks while storing task information in a MongoDB database.

The application is developed using Node.js and Express.js, with Mongoose handling database operations and task validation. Postman is used to test the API endpoints and verify their responses.

## ✨ Features

- **Create Tasks:** Add new tasks with a title, description, and completion status.
- **View All Tasks:** Retrieve all tasks stored in the database.
- **View Single Task:** Retrieve a specific task using its unique ID.
- **Update Tasks:** Modify existing task information using PUT and PATCH.
- **Delete Tasks:** Remove tasks from the database.
- **Filter Tasks:** Retrieve completed or incomplete tasks.
- **Data Validation:** Validate task information before saving it.
- **Error Handling:** Handle invalid requests, missing tasks, and unexpected server errors.
- **Database Integration:** Store task information permanently in MongoDB.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime for the backend |
| Express.js | Framework for creating REST API routes |
| MongoDB | Database for storing task information |
| Mongoose | Database connection, schema, and validation |
| Postman | Testing API requests and responses |
| dotenv | Managing environment variables |
| Nodemon | Automatically restarting the server during development |

## 📂 Project Structure

```text
Collaborative-TodoAPI/
│
├── config/
│   └── db.js
│
├── controllers/
│   └── taskController.js
│
├── middleware/
│   └── errorMiddleware.js
│
├── models/
│   └── Task.js
│
├── routes/
│   └── taskRoutes.js
│
├── .env
├── .gitignore
├── api.http
├── package.json
├── package-lock.json
├── README.md
└── server.js
```

### 📁 Folder Description

- **config/** – Contains the MongoDB database connection configuration.
- **controllers/** – Contains functions for creating, retrieving, updating, and deleting tasks.
- **middleware/** – Handles application errors and requests to unavailable routes.
- **models/** – Defines the structure and validation rules for task documents.
- **routes/** – Defines API endpoints and connects them to controller functions.
- **server.js** – Configures Express, connects the database, and starts the server.

## ⚙️ Installation and Setup

Follow these steps to run the project on your local computer.

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate into the project folder:

```bash
cd Collaborative-TodoAPI
```

### 2. Install Dependencies

Run the following command:

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the main project folder.

Add the following configuration:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/collaborative_todo
```

**Configuration details:**

- `PORT=5000` – Sets the port number for the Express server.
- `MONGO_URI` – Provides the MongoDB connection URL and database name.

### 4. Start MongoDB

Make sure MongoDB Community Server is installed and running on your computer.

You can use MongoDB Compass to view and manage the database.

### 5. Run the Application

Start the development server:

```bash
npm run dev
```

If everything is configured correctly, the terminal should display:

```text
MongoDB Connected: 127.0.0.1
Server running at http://localhost:5000
```

<details>
<summary><strong>💡 Troubleshooting</strong></summary>

- If MongoDB connection fails, check whether MongoDB is running.
- If the server does not start, check whether the required dependencies are installed.
- Make sure the `.env` file is located in the main project folder.
- Check that port 5000 is not already being used by another application.

</details>

---

## 🔗 API Documentation

### Base URL

```text
http://localhost:5000/api/tasks
```

### Available Endpoints

| HTTP Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/tasks` | Create a new task |
| `GET` | `/api/tasks` | Retrieve all tasks |
| `GET` | `/api/tasks?completed=true` | Retrieve completed tasks |
| `GET` | `/api/tasks?completed=false` | Retrieve incomplete tasks |
| `GET` | `/api/tasks/:id` | Retrieve a single task |
| `PATCH` | `/api/tasks/:id` | Update submitted task fields |
| `PUT` | `/api/tasks/:id` | Update submitted task fields |
| `DELETE` | `/api/tasks/:id` | Delete a task |

### 📝 Task Data Structure

Each task contains the following fields:

| Field | Data Type | Description |
|---|---|---|
| `_id` | ObjectId | Unique task identifier generated by MongoDB |
| `title` | String | Required task title, maximum 100 characters |
| `description` | String | Optional task description |
| `isCompleted` | Boolean | Task completion status; defaults to `false` |
| `dueDate` | Date | Optional task due date |
| `createdAt` | Date | Automatically records task creation time |
| `updatedAt` | Date | Automatically records the latest update time |

---

## 🧪 API Request Examples

The following examples demonstrate how to use the API with Postman.

### 1. Create a Task – POST

**Request URL**

```http
POST http://localhost:5000/api/tasks
```

**Request Body (JSON)**

```json
{
  "title": "Complete Web Development Assignment",
  "description": "Build and test the Collaborative To-Do REST API",
  "isCompleted": false
}
```

**Expected Result:** `201 Created`

### 2. Retrieve All Tasks – GET

**Request URL**

```http
GET http://localhost:5000/api/tasks
```

**Expected Result:** `200 OK`

Returns all available tasks from the database.

### 3. Retrieve a Single Task – GET

**Request URL**

```http
GET http://localhost:5000/api/tasks/TASK_ID
```

Replace `TASK_ID` with the actual task ID returned when creating a task.

**Expected Result:** `200 OK`

### 4. Update a Task – PATCH

**Request URL**

```http
PATCH http://localhost:5000/api/tasks/TASK_ID
```

**Request Body (JSON)**

```json
{
  "isCompleted": true
}
```

**Expected Result:** `200 OK`

### 5. Delete a Task – DELETE

**Request URL**

```http
DELETE http://localhost:5000/api/tasks/TASK_ID
```

**Expected Result:** `200 OK`

The selected task is removed from the database.

---

## 🔍 Postman Testing

Postman was used to test the API endpoints and verify whether the application handles different requests correctly.

The following 12 tests were performed:

| No. | Test Case | Expected Result |
|---|---|---|
| 1 | MongoDB Connected + Server Running | Successful connection |
| 2 | POST – Create Task | 201 Created |
| 3 | GET – All Tasks | 200 OK |
| 4 | GET – Single Task | 200 OK |
| 5 | GET – Invalid Task ID | 400 Bad Request |
| 6 | PATCH – Update Task | 200 OK |
| 7 | GET – Completed Tasks | 200 OK |
| 8 | PUT – Update Task | 200 OK |
| 9 | DELETE – Delete Task | 200 OK |
| 10 | DELETE – Invalid Task ID | 400 Bad Request |
| 11 | GET – Internal Server Error | 500 Internal Server Error |
| 12 | POST – Missing Title | 400 Bad Request |

**Note:** The internal server error test uses a temporary test route added specifically for testing. It should be removed from the final application.

---

## ⚠️ Error Handling

The application uses centralized error-handling middleware to manage errors and return appropriate responses.

| Status Code | Meaning | Example |
|---|---|---|
| `200` | OK | Task retrieved or updated successfully |
| `201` | Created | New task created successfully |
| `400` | Bad Request | Invalid task ID or missing required title |
| `404` | Not Found | Requested task or route does not exist |
| `500` | Internal Server Error | Unexpected server error |

This approach helps provide clear responses when users send invalid requests or when unexpected errors occur.

## 🗄️ Database Information

The application uses MongoDB to store task information.

| Database Detail | Value |
|---|---|
| Database Name | `collaborative_todo` |
| Collection Name | `tasks` |
| Database Type | NoSQL |
| ODM | Mongoose |

MongoDB Compass can be used to view the database, inspect task documents, and verify the stored information.

## 🔐 Security and Configuration

- Environment variables are stored in the `.env` file.
- The `.env` file should not be uploaded to a public GitHub repository.
- The `.gitignore` file should exclude `.env` and `node_modules/`.
- Incoming task data is checked before database operations.
- Error responses avoid exposing internal server details.

## 🚀 Future Improvements

The project can be extended with additional features, including:

- User registration and login.
- Authentication and authorization.
- Assigning tasks to different users.
- Task sharing and collaboration.
- Task priority and category management.
- Due-date reminders.
- Pagination and search functionality.

## 👨‍💻 Author

**Uchit Joshi**

Information Technology Student | Cybersecurity Enthusiast

Developed as part of a Web Development assignment.

---

<p align="center">

  **Built with ❤️ using Node.js, Express.js, and MongoDB**

</p>
