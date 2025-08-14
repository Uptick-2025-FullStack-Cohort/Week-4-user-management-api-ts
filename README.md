# Week 4 - User Management API (TypeScript & MongoDB)

This is a CRUD (Create, Read, Update, Delete) application built with Node.js, Express, TypeScript, and Mongoose ODM. It demonstrates how to use Mongoose to interact with a MongoDB database.

## Features

- RESTful API for user management
- Complete CRUD operations
- Type-safe backend with TypeScript
- MongoDB database integration with Mongoose
- Web interface for interacting with the API (located in `public/index.html`)

## Prerequisites

- Node.js (v12 or higher)
- npm (Node Package Manager)
- MongoDB Atlas Account (or a local MongoDB instance)

## Installation

1.  **Clone the repository**:

    ```bash
    git clone <your-repository-url>
    cd week-4-user-management-api-ts
    ```

2.  **Install dependencies**:

    ```bash
    npm install
    ```

3.  **Configure the database (MongoDB Atlas)**:

    - Create a `.env` file in the `week-4-user-management-api-ts` directory.
    - Add your MongoDB Atlas connection string to the `.env` file:

        ```
        MONGO_URI="mongodb+srv://<username>:<password>@<cluster-url>/user_management"
        ```
        *Make sure to replace `<username>`, `<password>`, and `<cluster-url>` with your actual MongoDB Atlas credentials and cluster URL.* 
        *For this project, the database name is `user_management`.* 
    - **Important:** Ensure your current IP address is whitelisted in your MongoDB Atlas Network Access settings.

4.  **Start the application in development mode**:

    ```bash
    npm run dev
    ```
    The server will run on `http://localhost:3000`.

5.  **Access the application**:

    - Web interface: `http://localhost:3000`
    - API base URL: `http://localhost:3000/api/users`

## API Endpoints

| Method | Endpoint         | Description           |
|--------|------------------|-----------------------|
| GET    | `/api/users`     | Get all users         |
| GET    | `/api/users/:id` | Get user by ID        |
| POST   | `/api/users`     | Create a new user     |
| PUT    | `/api/users/:id` | Update a user         |
| DELETE | `/api/users/:id` | Delete a user         |

## Project Structure

```
week-4-user-management-api-ts/
├── public/
│   └── index.html
├── src/
│   ├── config/
│   │   └── database.ts
│   ├── controllers/
│   │   └── userController.ts
│   ├── models/
│   │   ├── index.ts
│   │   └── User.ts
│   ├── routes/
│   │   └── userRoutes.ts
│   └── server.ts
├── .env
├── package.json
├── package-lock.json
├── tsconfig.json
└── test-server.ts
└── README.md
```
