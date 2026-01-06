@"
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb+srv://anand25:Makeitbetter%401@cluster0.uputzlb.mongodb.net/mern-app?retryWrites=true&w=majority
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production-mern-app-2026
CLIENT_URL=http://localhost:5173
"@ | Out-File -FilePath ".env" -Encoding ASCII -NoNewline
Write-Host "✅ .env file created successfully"
Get-Content .env
