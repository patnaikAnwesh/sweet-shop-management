# Sweet Shop Management System - Backend

A comprehensive RESTful API backend built with Spring Boot for managing a sweet shop inventory system.

## Technology Stack

- **Framework**: Spring Boot 3.2.0
- **Language**: Java 17
- **Database**: MongoDB (MongoDB Atlas cloud database)
- **Security**: Spring Security with JWT authentication
- **Build Tool**: Maven
- **Testing**: JUnit 5, Mockito

## Features

- User authentication and authorization (JWT-based)
- User registration and login
- CRUD operations for sweets inventory
- Search and filter sweets by name, category, and price range
- Purchase functionality (decreases stock)
- Restock functionality (admin only, increases stock)
- Role-based access control (USER, ADMIN)

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login and get JWT token

### Sweets (Protected)

- `GET /api/sweets` - Get all sweets
- `GET /api/sweets/search?name=&category=&minPrice=&maxPrice=` - Search sweets
- `GET /api/sweets/{id}` - Get sweet by ID
- `POST /api/sweets` - Create new sweet (Admin only)
- `PUT /api/sweets/{id}` - Update sweet (Admin only)
- `DELETE /api/sweets/{id}` - Delete sweet (Admin only)
- `POST /api/sweets/{id}/purchase` - Purchase sweet (decreases quantity)
- `POST /api/sweets/{id}/restock` - Restock sweet (Admin only, increases quantity)

## Getting Started

### Prerequisites

- Java 17 or higher
- Maven 3.6+
- MongoDB Atlas account (or local MongoDB instance)

### Installation

1. Clone the repository
2. Navigate to the backend directory
3. Build the project:
   ```bash
   mvn clean install
   ```

4. Run the application:
   ```bash
   mvn spring-boot:run
   ```

The API will be available at `http://localhost:8081`

### Default Users

The application initializes with two default users:

- **Admin**: 
  - Email: `admin@sweetshop.com`
  - Password: `admin123`

- **Regular User**:
  - Email: `user@sweetshop.com`
  - Password: `user123`

### Database Configuration

The application uses MongoDB Atlas (cloud MongoDB). 

**Important:** Before running the application, you must set the MongoDB password as an environment variable:

**Windows (PowerShell):**
```powershell
$env:MONGODB_PASSWORD="your_actual_password"
```

**Windows (CMD):**
```cmd
set MONGODB_PASSWORD=your_actual_password
```

**Linux/Mac:**
```bash
export MONGODB_PASSWORD="your_actual_password"
```

For detailed MongoDB setup instructions, see [MONGODB_SETUP.md](./MONGODB_SETUP.md)

## Configuration

Key configuration in `application.yml`:

- Server port: `8081`
- MongoDB URI: Set via `MONGODB_URI` environment variable or use `MONGODB_PASSWORD` for default connection string
- JWT secret: Set via `JWT_SECRET` environment variable (default provided)
- JWT expiration: 24 hours
- CORS: Configured for `http://localhost:8080` (frontend)

## Testing

Run tests with:
```bash
mvn test
```

The project includes unit tests for services following TDD principles.

## Project Structure

```
backend/
├── src/
│   ├── main/
│   │   ├── java/com/sweetshop/
│   │   │   ├── config/          # Configuration classes
│   │   │   ├── controller/      # REST controllers
│   │   │   ├── dto/             # Data Transfer Objects
│   │   │   ├── exception/       # Exception handlers
│   │   │   ├── model/           # Entity models
│   │   │   ├── repository/      # Data access layer
│   │   │   ├── security/       # Security configuration
│   │   │   ├── service/         # Business logic
│   │   │   └── util/            # Utility classes
│   │   └── resources/
│   │       └── application.yml  # Application configuration
│   └── test/                    # Test files
└── pom.xml                      # Maven configuration
```

## Security

- JWT tokens are used for authentication
- Passwords are encrypted using BCrypt
- Role-based access control for admin operations
- CORS configured for frontend integration

## My AI Usage

### AI Tools Used

I used **Claude (Anthropic's AI Assistant)** to help develop this backend application.

### How I Used AI

1. **Project Structure Planning**: I asked the AI to help design the overall architecture of the Spring Boot application, including package structure, entity relationships, and security configuration.

2. **Code Generation**: The AI assisted in generating:
   - Entity models (User, Sweet) with proper JPA annotations
   - Repository interfaces with custom query methods
   - DTO classes for request/response handling
   - Service layer implementations with business logic
   - REST controllers with proper error handling
   - Security configuration for JWT authentication

3. **JWT Implementation**: I used the AI to help implement JWT token generation and validation, including:
   - JwtUtil class for token operations
   - JwtAuthenticationFilter for request filtering
   - Security configuration for token-based authentication

4. **Testing**: The AI helped generate unit test templates following TDD principles, including:
   - Test structure for AuthService
   - Test cases for SweetService
   - Mock setup and assertions

5. **Error Handling**: The AI assisted in creating a global exception handler for consistent error responses.

6. **Documentation**: The AI helped structure and write comprehensive README documentation.

### Reflection on AI Impact

**Positive Impacts:**
- **Speed**: Significantly accelerated development by generating boilerplate code and standard patterns
- **Best Practices**: The AI suggested following Spring Boot conventions and security best practices
- **Learning**: Helped me understand JWT implementation details and Spring Security configuration
- **Consistency**: Ensured consistent code style and structure across the project

**Challenges:**
- **Customization**: Some generated code needed manual adjustment to fit specific requirements
- **Testing**: Had to verify and sometimes modify AI-generated tests to ensure they properly test the actual business logic
- **Integration**: Required careful integration of AI-generated components to ensure they work together seamlessly

**Responsible Usage:**
- I reviewed all AI-generated code before committing
- I ensured all code follows project requirements and best practices
- I added proper error handling and validation that the AI might have missed
- I wrote additional tests to cover edge cases not initially considered

**Conclusion:**
AI was an invaluable tool in this project, especially for generating standard Spring Boot patterns and helping with JWT implementation. However, I maintained full control over the architecture decisions and ensured all code meets the project requirements. The AI acted as a coding assistant, not a replacement for understanding the codebase and making informed decisions.

