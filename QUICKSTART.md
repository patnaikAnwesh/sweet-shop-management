# Quick Start Guide

## Prerequisites

- Java 17 or higher
- Node.js 18+ and npm
- Maven 3.6+

## Step-by-Step Setup

### 1. Start the Backend

```bash
cd backend
mvn clean install
mvn spring-boot:run
```

The backend will start on `http://localhost:8081`

### 2. Start the Frontend

Open a new terminal:

```bash
cd sweet-shop-manager-main
npm install
npm run dev
```

The frontend will start on `http://localhost:8080`

### 3. Access the Application

1. Open your browser and navigate to `http://localhost:8080`
2. You can either:
   - Register a new account
   - Use the default credentials:
     - **Admin**: `admin@sweetshop.com` / `admin123`
     - **User**: `user@sweetshop.com` / `user123`

### 4. Test the Application

- **As a User**:
  - Browse sweets in the Shop
  - Search and filter sweets
  - Purchase sweets (decreases inventory)

- **As an Admin**:
  - All user features
  - Access Admin Dashboard
  - Add, edit, delete sweets
  - Restock inventory

## Troubleshooting

### Backend won't start
- Ensure Java 17+ is installed: `java -version`
- Check if port 8081 is available
- Verify Maven is installed: `mvn -version`

### Frontend won't start
- Ensure Node.js 18+ is installed: `node -version`
- Try deleting `node_modules` and running `npm install` again
- Check if port 8080 is available

### API calls failing
- Ensure backend is running on port 8081
- Check browser console for CORS errors
- Verify JWT token is being stored in localStorage

### Database issues
- H2 database is in-memory and resets on restart
- For persistent data, configure PostgreSQL in `application.yml`

## API Testing

You can test the API using curl or Postman:

### Register
```bash
curl -X POST http://localhost:8081/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123","name":"Test User"}'
```

### Login
```bash
curl -X POST http://localhost:8081/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@sweetshop.com","password":"admin123"}'
```

### Get Sweets (with token)
```bash
curl -X GET http://localhost:8081/api/sweets \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## Next Steps

- Review the [README.md](./README.md) for detailed documentation
- Check [backend/README.md](./backend/README.md) for API documentation
- Explore the codebase to understand the implementation

