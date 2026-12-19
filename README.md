# OpportunityHub

## Project Description
OpportunityHub is a MERN-stack web application designed to help students discover opportunities and manage their applications through a centralized platform.

## Key Features
- User registration and authentication.
- Secure JWT-based authentication.
- Browse and manage opportunities.
- Submit and manage applications.
- User profile management.
- REST API integration between frontend and backend.
- MongoDB database integration.

## Technology Stack
- Frontend: React.js, JavaScript, CSS, Vite
- Backend: Node.js, Express.js
- Database: MongoDB, Mongoose
- Authentication: JSON Web Tokens
- Version Control: Git and GitHub

## Application Architecture

```text
OpportunityHub
|
|-- frontend/
|   |-- React application
|   |-- Components and pages
|   |-- API integration
|   |
|-- backend/
    |-- config/
    |-- controllers/
    |-- middleware/
    |-- models/
    |-- routes/
    |-- server.js
```

## Installation and Setup

### Prerequisites
- Node.js and npm
- MongoDB Atlas account or MongoDB instance
- Git

### 1. Clone the repository

```bash
git clone https://github.com/mahammadarshad25/Opportunity-Hub.git
cd Opportunity-Hub
```

### 2. Configure the backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_secret
```

Start the backend:

```bash
npm start
```

### 3. Configure the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite.

## Testing

- Verified frontend production build using `npm run build`.
- Verified Git repository and committed project files.
- Backend API and database workflows should be tested with a configured MongoDB connection before production release.

## AI-Assisted Development – Code0

The Code0 VS Code extension was part of the assessment's required development workflow.

Document the following activities after actually performing and verifying them:

1. Application understanding: Used Code0 to understand the existing project structure and application workflow.
2. Component development: Used Code0 to assist with React component development and independently reviewed the resulting code.
3. API development: Used Code0 to assist with backend API implementation and checked API logic.
4. Debugging: Used Code0 to investigate development errors and independently verify fixes.
5. Code review: Used Code0 to review code quality and assess possible improvements.

## Known Limitations
- Production deployment and hosted database connectivity require final verification.
- Application workflows should be tested with the production environment before release.

## Author
Mahammad Arshad

GitHub: https://github.com/mahammadarshad25

## Project Repository
https://github.com/mahammadarshad25/Opportunity-Hub
