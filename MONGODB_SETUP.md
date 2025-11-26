# MongoDB Setup Guide

## Option 1: MongoDB Atlas (Cloud - Recommended - 2 minutes)

1. Go to https://www.mongodb.com/cloud/atlas/register
2. Sign up for a free account
3. Create a free cluster (M0 - Free tier)
4. Click "Connect" → "Connect your application"
5. Copy the connection string (looks like: `mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority`)
6. Replace `<password>` with your database password
7. Update `backend/.env` file:

```env
MONGODB_URI=mongodb+srv://username:yourpassword@cluster0.xxxxx.mongodb.net/assignment_db?retryWrites=true&w=majority
```

8. Restart the backend server

## Option 2: Local MongoDB Installation

If you prefer local MongoDB:

1. Wait for any ongoing Homebrew installation to complete
2. Or manually install:
   ```bash
   brew tap mongodb/brew
   brew install mongodb-community
   ```
3. Start MongoDB:
   ```bash
   brew services start mongodb-community
   ```
4. The backend will automatically connect to `mongodb://localhost:27017/assignment_db`

## Quick Test

After setup, test the connection:
```bash
curl http://localhost:5000/api/health
```

You should see: `{"status":"OK","message":"Server is running"}`

