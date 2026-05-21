# Basic Login System

A simple authentication API built with Node.js, Express, MongoDB, Mongoose, bcrypt, and JSON Web Tokens (JWT).

## Features

- User registration
- Password hashing with bcrypt
- User login authentication
- JWT token generation
- Express API routes
- MongoDB database integration

## Technologies Used

- Node.js
- Express
- MongoDB Atlas
- Mongoose
- bcrypt
- JSON Web Token
- dotenv

## API Endpoints

### Register User

POST /api/users/register

### Login User

POST /api/users/login

## Environment Variables

Create a `.env` file with:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=3000
```

## Run the Server

```bash
node server.js
```

## Author

Monica Davila
