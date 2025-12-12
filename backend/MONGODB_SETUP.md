# MongoDB Setup Guide

## MongoDB Atlas Connection

This application is configured to use MongoDB Atlas (cloud MongoDB). 

### Connection String

The connection string format is:
```
mongodb+srv://anwesh-2523:<db_password>@cluster0.b3aatau.mongodb.net/sweetshop?retryWrites=true&w=majority&appName=Cluster0
```

### Configuration

1. **Set MongoDB Password as Environment Variable**

   The password should be set as an environment variable `MONGODB_PASSWORD`:
   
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

2. **Or Set Full Connection URI**

   You can also set the full connection URI directly:
   
   **Windows (PowerShell):**
   ```powershell
   $env:MONGODB_URI="mongodb+srv://anwesh-2523:your_password@cluster0.b3aatau.mongodb.net/sweetshop?retryWrites=true&w=majority&appName=Cluster0"
   ```
   
   **Linux/Mac:**
   ```bash
   export MONGODB_URI="mongodb+srv://anwesh-2523:your_password@cluster0.b3aatau.mongodb.net/sweetshop?retryWrites=true&w=majority&appName=Cluster0"
   ```

3. **Run the Application**

   After setting the environment variable, run the application:
   ```bash
   mvn spring-boot:run
   ```

### Using Local MongoDB (Optional)

If you prefer to use a local MongoDB instance, update `application.yml`:

```yaml
spring:
  data:
    mongodb:
      host: localhost
      port: 27017
      database: sweetshop
```

### Database Collections

The application will automatically create the following collections:
- `users` - Stores user accounts
- `sweets` - Stores sweet inventory

### Initial Data

On first startup, the application will automatically create:
- Admin user: `admin@sweetshop.com` / `admin123`
- Regular user: `user@sweetshop.com` / `user123`
- Sample sweets inventory (9 items)

### Troubleshooting

**Connection Issues:**
- Verify your MongoDB Atlas cluster is running
- Check that your IP address is whitelisted in MongoDB Atlas
- Ensure the password is correctly set in the environment variable
- Verify the connection string format is correct

**Authentication Errors:**
- Double-check the username and password
- Ensure special characters in the password are URL-encoded if needed

**Network Issues:**
- Check your internet connection
- Verify MongoDB Atlas cluster is accessible
- Check firewall settings

