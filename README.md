# MERN Todo Application

A full-stack Todo application built using MongoDB, Express.js, React, and Node.js, deployed on an AWS EC2 Ubuntu server.

**Author:** Richmond Wachira

## 1. Project Overview

This project demonstrates the implementation and deployment of a MERN stack application.

Users can create, retrieve, update, and delete Todo records through REST API endpoints. MongoDB Atlas provides persistent database storage.

The application was developed as part of my practical learning in full-stack development, DevOps, and cloud engineering.

## 2. Technologies Used

### Frontend
- React
- Axios
- JavaScript
- HTML and CSS

### Backend
- Node.js
- Express.js
- Mongoose
- dotenv

### Database
- MongoDB Atlas

### Cloud Infrastructure
- AWS EC2
- Ubuntu 24.04.5 LTS

### Development Tools
- Git and GitHub
- npm
- Jest
- React Testing Library
- curl

## 3. Development Environment

The application was tested using:

| Component | Version |
|---|---|
| Ubuntu | 24.04.5 LTS |
| Node.js | v22.23.5 |
| npm | 10.9.9 |
| MongoDB Atlas | MongoDB 8.0.40 |

The backend runs on port 5000.

The React development server runs on port 3000.

## 4. Application Architecture

The application follows the MERN architecture:

1. React provides the user interface.
2. Axios sends HTTP requests to the Express API.
3. Express processes requests and validates input.
4. Mongoose communicates with MongoDB Atlas.
5. MongoDB Atlas stores Todo records.
6. Express returns JSON responses.
7. React displays the retrieved data.

During development, React uses a proxy configured in
`client/package.json`:

```json
"proxy": "http://localhost:5000"
```

This allows frontend requests to use relative API paths.

## 5. Application Features

The application supports:

- Creating Todo records.
- Retrieving Todo records.
- Updating Todo records through the API.
- Deleting Todo records.
- Persistent storage using MongoDB Atlas.
- Input validation.
- Meaningful HTTP error responses.
- Database connectivity checks.
- Application health and readiness endpoints.

The React interface currently supports creating, displaying,
and deleting Todo records.

The PUT update operation is implemented and tested through
the REST API.

## 6. Project Structure

```text
Todo/
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── App.js
│   │   └── App.test.js
│   └── package.json
├── models/
├── routes/
│   └── api.js
├── index.js
├── package.json
├── package-lock.json
├── .env.example
├── .gitignore
└── README.md
```

## 7. Installation Instructions

### Prerequisites

Install Node.js and npm.

The tested environment uses:

- Node.js v22.23.5
- npm 10.9.9

Clone the authorised project repository:

```bash
git clone <repository-url>
cd <repository-directory>
```

### Install Backend Dependencies

```bash
npm ci
```

### Install Frontend Dependencies

```bash
cd client
npm ci
cd ..
```

Both project directories contain package-lock.json files.

### npm install vs npm ci

`npm install` installs dependencies and may update the
dependency lockfile when required.

`npm ci` performs a clean installation using the existing
package-lock.json file.

For automated deployments, `npm ci` is preferred because
it provides more consistent dependency installation.

## 8. Environment Configuration

Copy the example environment file:

```bash
cp .env.example .env
```

Update `.env` with the actual MongoDB Atlas connection string.

Example:

```text
PORT=5000
DB=mongodb+srv://USERNAME:PASSWORD@YOUR_CLUSTER.mongodb.net/YOUR_DATABASE
```

Replace all placeholders with authorised configuration values.

Never commit real database credentials to GitHub.

The `.env` file is excluded through `.gitignore`.

## 9. Running the Application

### Start Backend Only

```bash
npm start
```

### Start Backend with Nodemon

```bash
npm run start-watch
```

### Start Backend and React Together

```bash
npm run dev
```

Alternatively, start the services separately.

Backend:

```bash
node index.js
```

Frontend:

```bash
cd client
npm start
```

Development URLs:

- React: http://localhost:3000
- Express: http://localhost:5000

## 10. REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/todos | Retrieve all Todos |
| POST | /api/todos | Create a Todo |
| PUT | /api/todos/:id | Update a Todo |
| DELETE | /api/todos/:id | Delete a Todo |

### Example POST Request

```bash
curl -i -X POST http://localhost:5000/api/todos \
-H "Content-Type: application/json" \
-d '{"action":"Complete MERN Assignment"}'
```

### Example GET Request

```bash
curl -i http://localhost:5000/api/todos
```

### API Response Codes

| HTTP Status | Meaning |
|---|---|
| 200 | Successful retrieval, update, or deletion |
| 201 | Todo successfully created |
| 400 | Invalid input or MongoDB document ID |
| 404 | Requested Todo does not exist |
| 500 | Unexpected application error |
| 503 | Database unavailable |

Todo descriptions must contain between 1 and 200 characters.

## 11. MongoDB Connectivity and Readiness

The Express backend waits for MongoDB Atlas to connect
successfully before starting the HTTP server.

If the initial database connection fails, application
startup fails rather than accepting database-dependent requests.

### Health Endpoint

```bash
curl -i http://localhost:5000/health
```

Expected successful response:

```json
{
  "status": "UP",
  "service": "MERN Todo API"
}
```

### Readiness Endpoint

```bash
curl -i http://localhost:5000/ready
```

Expected successful response:

```json
{
  "status": "READY",
  "database": "CONNECTED"
}
```

When MongoDB is disconnected, the readiness endpoint
returns HTTP 503.

The health endpoint confirms that the HTTP application
responds, while readiness checks the Mongoose connection state.

## 12. Application Testing

### Backend Testing

The following operations were tested successfully:

- GET Todo records.
- POST Todo creation.
- PUT Todo update.
- DELETE Todo removal.
- HTTP 400 for empty input.
- HTTP 400 for invalid MongoDB IDs.
- HTTP 404 for nonexistent records.
- HTTP 201 for successful creation.
- HTTP 200 for successful updates.

API testing was performed using curl on the AWS EC2 instance.

### Frontend Testing

The React application was accessed through the EC2 public IP.

The following functionality was verified:

- Loading the Todo interface.
- Creating a Todo through React.
- Retrieving saved Todo records.
- Preserving data after browser refresh.
- Preserving data after restarting the application.

### Automated Tests

React Testing Library and Jest are used for automated testing.

Run:

```bash
cd client
CI=true npm test -- --watch=false
```

Two tests passed:

1. Rendering the Todo application heading.
2. Displaying Todo records retrieved through mocked Axios responses.

These automated tests do not require a live MongoDB connection.

## 13. AWS EC2 Deployment

The application was deployed and tested on an AWS EC2
instance running Ubuntu 24.04.5 LTS.

### Verified Deployment Activities

- Connected to the EC2 instance.
- Verified Node.js and npm versions.
- Started the Express backend.
- Connected successfully to MongoDB Atlas.
- Started the React development server.
- Accessed the React interface through the EC2 public IP.
- Tested API operations.
- Verified database persistence.

### Security-Group Configuration

The backend port 5000 was removed from public inbound access.

React currently uses port 3000 for development access.

SSH port 22 remains subject to further access restriction.

The development deployment uses HTTP.

It is not yet configured as a production HTTPS deployment.

## 14. Application Security

The following security practices were implemented:

- Database credentials stored in `.env`.
- `.env` excluded from Git tracking.
- Sanitised `.env.example` provided.
- Public inbound access to backend port 5000 removed.
- MongoDB Atlas IP access restricted.
- CORS configured for the current React frontend origin.
- Invalid API input rejected.
- Appropriate HTTP error responses implemented.

The current CORS configuration is intended for the
development environment and is not an authentication mechanism.

Additional production security measures would include:

- HTTPS.
- Restricting SSH access.
- Authentication and authorisation.
- Secure secrets management.
- Restricting frontend development-server exposure.
- Monitoring and security updates.

## 15. Development vs Production Deployment

The current implementation uses development servers.

### Development Environment

- React development server on port 3000.
- Express backend on port 5000.
- HTTP access.
- Manual application startup.
- Development-focused logging.

### Recommended Production Architecture

A production deployment would use:

1. `npm run build` to generate optimised React assets.
2. Nginx to serve the React production build.
3. Nginx reverse proxy for backend API requests.
4. A Node.js service managed through systemd or PM2.
5. HTTPS using a valid TLS certificate.
6. Restricted AWS security-group rules.
7. Environment-based configuration.
8. Application monitoring and automated restart policies.

These are recommended production improvements and have
not yet been implemented in the current deployment.

## 16. Deployment Reproducibility

Dependency lockfiles are included for both frontend
and backend installations.

For consistent automated installation:

```bash
npm ci
```

This is preferred over `npm install` in CI/CD pipelines
because it installs dependencies according to the lockfile.

Future improvements could include:

- GitHub Actions CI/CD.
- Automated API tests.
- Automated deployment.
- Deployment health checks.
- Containerisation using Docker.
- Infrastructure as Code.

## 17. Challenges and Learning Outcomes

During implementation, I worked through several challenges.

### Dependency Resolution

I encountered a missing Mongoose module when attempting
to start a backend file outside the correct project directory.

I resolved this by identifying the correct application
directory and running the backend from the project root.

### Application Readiness

Initially, Express started independently of MongoDB connectivity.

I improved startup behaviour so that the database connection
is established before the server begins accepting requests.

### API Reliability

I improved API validation and implemented meaningful
HTTP responses for invalid requests and missing records.

### Application Testing

I replaced the default React test with tests relevant
to the Todo application.

I also verified application functionality using curl
and browser-based testing.

### Cloud Security

I reviewed AWS security-group rules and MongoDB Atlas
network access.

I removed public inbound access to the Express backend
and restricted MongoDB Atlas access to authorised IP addresses.

These activities improved my understanding of application
deployment, security, troubleshooting, and reliability.

## 18. Future Improvements

Potential improvements include:

- Implementing Todo updates in the React interface.
- Improving frontend error notifications.
- Adding more automated API and frontend tests.
- Deploying the React production build through Nginx.
- Configuring HTTPS.
- Implementing CI/CD using GitHub Actions.
- Introducing a Node.js service manager.
- Adding monitoring and structured logging.
- Implementing automated deployment verification.

## 19. Author

Richmond Wachira

MERN Stack Application Project

DevOps and Cloud Engineering Learning Portfolio
