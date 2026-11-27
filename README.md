# MERN Todo Application

A full-stack Todo application built with MongoDB, Express.js, React, and Node.js and deployed on an AWS EC2 Ubuntu server.

## Project Overview

This project demonstrates a complete MERN application where users can create, view, and delete Todo items. Todo data is stored persistently in MongoDB Atlas.

## Technologies Used

- MongoDB Atlas
- Express.js
- React
- Node.js
- Mongoose
- Axios
- AWS EC2
- Ubuntu 24.04 LTS
- Postman
- Git and GitHub

## Features

- Create Todo items
- Retrieve saved Todo items
- Delete Todo items
- Store data persistently in MongoDB Atlas
- Access the application through a React frontend
- Test backend endpoints using Postman

## Architecture

- **React** provides the frontend interface.
- **Axios** sends frontend HTTP requests.
- **Express.js** provides the REST API.
- **Mongoose** connects the backend to MongoDB.
- **MongoDB Atlas** stores Todo records.
- **Node.js** runs the backend server.
- **AWS EC2** hosts the application.

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/todos` | Retrieve all Todo items |
| POST | `/api/todos` | Create a Todo item |
| DELETE | `/api/todos/:id` | Delete a Todo item |

## Project Structure

```text
Todo/
├── client/
│   └── src/
│       ├── components/
│       │   ├── Input.js
│       │   ├── ListTodo.js
│       │   └── Todo.js
│       ├── App.js
│       ├── App.css
│       └── index.css
├── models/
│   └── todo.js
├── routes/
│   └── api.js
├── .gitignore
├── index.js
├── package.json
├── package-lock.json
└── README.md
```

## Local Setup

Clone the repository:

```bash
git clone <repository-url>
cd mern-todo-app
```

Install the backend dependencies:

```bash
npm install
```

Install the frontend dependencies:

```bash
cd client
npm install
cd ..
```

## Environment Configuration

Create a `.env` file in the project root:

```text
DB=<your-mongodb-atlas-connection-string>
```

The `.env` file must not be committed to GitHub.

## Run the Application

Start the backend and frontend together:

```bash
npm run dev
```

The services run on:

- React frontend: `http://localhost:3000`
- Express backend: `http://localhost:5000`

## Testing

The REST API was tested using Postman.

Example POST request:

```json
{
  "action": "Finish MERN Project"
}
```

The frontend was tested by creating a Todo item and refreshing the browser to confirm that the item remained stored in MongoDB Atlas.

## AWS Deployment

The application was deployed on an AWS EC2 instance running Ubuntu 24.04 LTS.

The development environment used:

- TCP port `3000` for React
- TCP port `5000` for Express
- TCP port `22` for SSH administration

For production, restrict inbound rules and serve the React production build through a reverse proxy such as Nginx.

## Security

- MongoDB credentials are stored in `.env`.
- `.env` is excluded through `.gitignore`.
- Dependency directories are not committed.
- Secrets must never be embedded directly in source code.

## Author

Richmond Wachira
