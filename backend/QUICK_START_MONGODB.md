# Quick Start with MongoDB

## Step 1: Set MongoDB Password

Before running the application, set your MongoDB Atlas password as an environment variable.

### Windows (PowerShell)
```powershell
$env:MONGODB_PASSWORD="your_actual_password_here"
```

### Windows (CMD)
```cmd
set MONGODB_PASSWORD=your_actual_password_here
```

### Linux/Mac
```bash
export MONGODB_PASSWORD="your_actual_password_here"
```

## Step 2: Run the Application

```bash
cd backend
mvn clean install
mvn spring-boot:run
```

## Alternative: Set Full Connection URI

If you prefer to set the full connection URI directly:

### Windows (PowerShell)
```powershell
$env:MONGODB_URI="mongodb+srv://anwesh-2523:your_password@cluster0.b3aatau.mongodb.net/sweetshop?retryWrites=true&w=majority&appName=Cluster0"
```

### Linux/Mac
```bash
export MONGODB_URI="mongodb+srv://anwesh-2523:your_password@cluster0.b3aatau.mongodb.net/sweetshop?retryWrites=true&w=majority&appName=Cluster0"
```

## Verify Connection

Once the application starts, you should see:
- Application running on `http://localhost:8081`
- MongoDB connection successful (no errors in logs)
- Default users and sweets initialized

## Default Credentials

- **Admin**: `admin@sweetshop.com` / `admin123`
- **User**: `user@sweetshop.com` / `user123`

## Troubleshooting

**Connection Error:**
- Verify the password is correct
- Check that your IP is whitelisted in MongoDB Atlas
- Ensure the cluster is running

**Authentication Failed:**
- Double-check username and password
- URL-encode special characters in password if needed

For more details, see [MONGODB_SETUP.md](./MONGODB_SETUP.md)

