# Project Portfolio - Backend

Node.js + Express + MongoDB backend for the Project Portfolio team task manager.

## Setup

1. Clone the repo
2. Run `npm install`
3. Create a `.env` file (see `.env.example`)
4. Run `npm run dev` for development

## API Endpoints

### Auth
- POST `/api/auth/signup` - Register new user
- POST `/api/auth/login` - Login

### Projects
- GET `/api/projects` - Get all projects
- POST `/api/projects` - Create project (admin only)
- GET `/api/projects/:id` - Get single project
- PUT `/api/projects/:id` - Update project (admin only)
- DELETE `/api/projects/:id` - Delete project (admin only)

### Tasks
- GET `/api/tasks` - Get tasks (filter by ?project=id or ?status=)
- POST `/api/tasks` - Create task (admin only)
- PUT `/api/tasks/:id` - Update task
- DELETE `/api/tasks/:id` - Delete task (admin only)

### Users
- GET `/api/users` - Get all users
- GET `/api/users/me` - Get current user

## Tech Stack
- Node.js + Express
- MongoDB + Mongoose
- JWT for auth
- bcryptjs for password hashing

## Deployment (Railway)
1. Push to GitHub
2. Connect repo to Railway
3. Add environment variables in Railway dashboard
4. Done!
