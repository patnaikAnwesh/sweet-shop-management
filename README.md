# Sweet Shop Management System

A full-stack application for managing a sweet shop inventory, built with React (frontend) and Spring Boot (backend).

## Project Overview

This project implements a complete sweet shop management system with:
- User authentication and authorization
- Inventory management
- Purchase and restock functionality
- Admin dashboard
- Search and filter capabilities

## Technology Stack

### Frontend
- React 18 with TypeScript
- Vite
- Tailwind CSS
- shadcn/ui components
- React Router
- React Query

### Backend
- Spring Boot 3.2.0
- Java 17
- H2 Database (development) / PostgreSQL (production)
- Spring Security with JWT
- Maven

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Java 17+
- Maven 3.6+

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd sweet-shop-manager-main
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

The frontend will be available at `http://localhost:8080`

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Build the project:
   ```bash
   mvn clean install
   ```

3. Run the application:
   ```bash
   mvn spring-boot:run
   ```

The backend API will be available at `http://localhost:8081`

### Default Credentials

- **Admin User**:
  - Email: `admin@sweetshop.com`
  - Password: `admin123`

- **Regular User**:
  - Email: `user@sweetshop.com`
  - Password: `user123`

## Project Structure

```
.
├── backend/                 # Spring Boot backend
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/       # Java source code
│   │   │   └── resources/  # Configuration files
│   │   └── test/          # Test files
│   └── pom.xml           # Maven configuration
│
└── sweet-shop-manager-main/  # React frontend
    ├── src/
    │   ├── components/   # React components
    │   ├── contexts/     # React contexts
    │   ├── pages/        # Page components
    │   ├── services/     # API service
    │   └── types/        # TypeScript types
    └── package.json
```

## Features

### User Features
- User registration and login
- Browse sweets catalog
- Search and filter sweets
- Purchase sweets (decreases inventory)

### Admin Features
- All user features
- Add, edit, and delete sweets
- Restock inventory
- View inventory statistics

## API Documentation

See [backend/README.md](./backend/README.md) for detailed API documentation.

## Development

### Running Tests

**Backend:**
```bash
cd backend
mvn test
```

**Frontend:**
```bash
cd sweet-shop-manager-main
npm test
```

### Building for Production

**Backend:**
```bash
cd backend
mvn clean package
java -jar target/sweet-shop-backend-1.0.0.jar
```

**Frontend:**
```bash
cd sweet-shop-manager-main
npm run build
```

## My AI Usage

### AI Tools Used

I used **Claude (Anthropic's AI Assistant)** throughout the development of this project.

### How I Used AI

#### Backend Development
1. **Project Setup**: AI helped generate the Spring Boot project structure, Maven configuration, and initial application setup.

2. **Entity Models**: AI assisted in creating JPA entity models (User, Sweet) with proper annotations and relationships.

3. **Security Implementation**: AI helped implement JWT authentication, including:
   - JWT utility class for token generation/validation
   - Security filter chain configuration
   - Password encoding setup

4. **Service Layer**: AI generated service implementations with business logic for authentication and sweet management.

5. **REST Controllers**: AI created REST controllers with proper request/response handling, validation, and error handling.

6. **Testing**: AI generated unit test templates following TDD principles.

#### Frontend Integration
1. **API Service**: AI helped create a TypeScript API service class for communicating with the backend.

2. **Context Updates**: AI assisted in updating React contexts to use real API calls instead of mock data.

3. **Async Handling**: AI helped update components to properly handle async operations.

### Reflection on AI Impact

**Positive Impacts:**
- **Accelerated Development**: Significantly reduced time spent on boilerplate code and standard patterns
- **Best Practices**: AI suggested following framework conventions and security best practices
- **Code Quality**: Generated code followed consistent patterns and structure
- **Learning**: Helped understand complex concepts like JWT implementation and Spring Security

**Challenges:**
- **Integration**: Required careful integration of AI-generated components
- **Customization**: Some generated code needed manual adjustment for specific requirements
- **Testing**: Had to verify and enhance AI-generated tests
- **Error Handling**: Added additional error handling and edge cases

**Responsible Usage:**
- Reviewed all AI-generated code before committing
- Ensured code meets project requirements and follows best practices
- Added proper validation, error handling, and edge case coverage
- Maintained full understanding of the codebase architecture

**Conclusion:**
AI was instrumental in this project, especially for generating standard patterns and helping with complex implementations like JWT authentication. However, I maintained full control over architectural decisions and ensured all code meets the project requirements. The AI served as a powerful coding assistant, enhancing productivity while I maintained responsibility for the final code quality and functionality.

## License

This project is part of a TDD Kata exercise.

