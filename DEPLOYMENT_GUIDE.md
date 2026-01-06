# Deployment Guide

Complete guide to deploy your MERN application to production.

## 📋 Pre-Deployment Checklist

### Backend
- [ ] All environment variables configured
- [ ] Database connection secured (MongoDB Atlas)
- [ ] API routes tested
- [ ] Error handling implemented
- [ ] Rate limiting configured
- [ ] CORS properly configured
- [ ] Security headers added
- [ ] Logging setup complete

### Frontend
- [ ] API endpoints pointing to production URL
- [ ] All console.logs removed
- [ ] Build tested locally
- [ ] Environment variables configured
- [ ] Error boundaries implemented
- [ ] Loading states handled
- [ ] Responsive design verified

---

## 🗄️ Database Deployment (MongoDB Atlas)

### Step 1: Create MongoDB Atlas Account
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Sign up for a free account
3. Create a new cluster (Free tier available)

### Step 2: Configure Database
1. Click "Connect" on your cluster
2. Add your connection IP (or use 0.0.0.0/0 for development)
3. Create database user with username and password
4. Get your connection string

### Step 3: Connection String Format
```
mongodb+srv://<username>:<password>@cluster.mongodb.net/<dbname>?retryWrites=true&w=majority
```

### Step 4: Update Environment Variables
```env
MONGODB_URI=your_mongodb_atlas_connection_string
```

---

## 🚀 Backend Deployment

### Option 1: Render (Recommended - Free Tier Available)

#### Step 1: Prepare Repository
1. Push your code to GitHub
2. Ensure `package.json` has start script:
```json
"scripts": {
  "start": "node server.js"
}
```

#### Step 2: Deploy on Render
1. Go to [Render](https://render.com/)
2. Sign up and connect GitHub
3. Click "New +" → "Web Service"
4. Select your repository
5. Configure:
   - **Name**: your-app-backend
   - **Environment**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Plan**: Free

#### Step 3: Add Environment Variables
In Render dashboard, add:
```
NODE_ENV=production
MONGODB_URI=your_mongodb_atlas_uri
JWT_SECRET=your_secret_key
CLIENT_URL=your_frontend_url
PORT=5000
```

#### Step 4: Deploy
- Click "Create Web Service"
- Render will automatically deploy
- Note your backend URL: `https://your-app.onrender.com`

### Option 2: Railway

1. Go to [Railway](https://railway.app/)
2. Sign up with GitHub
3. Click "New Project" → "Deploy from GitHub repo"
4. Select your repository
5. Add environment variables
6. Deploy automatically

### Option 3: Heroku

1. Install Heroku CLI
2. Login: `heroku login`
3. Create app: `heroku create your-app-name`
4. Set environment variables:
```bash
heroku config:set MONGODB_URI=your_uri
heroku config:set JWT_SECRET=your_secret
heroku config:set NODE_ENV=production
```
5. Deploy: `git push heroku main`

---

## 💻 Frontend Deployment

### Option 1: Vercel (Recommended)

#### Step 1: Prepare for Deployment
1. Update `.env` with production API URL:
```env
VITE_API_URL=https://your-backend-url.onrender.com/api
```

2. Test build locally:
```bash
npm run build
npm run preview
```

#### Step 2: Deploy on Vercel
1. Go to [Vercel](https://vercel.com/)
2. Sign up with GitHub
3. Click "Add New" → "Project"
4. Import your GitHub repository
5. Configure:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`

#### Step 3: Add Environment Variables
In Vercel dashboard:
```
VITE_API_URL=https://your-backend-url.onrender.com/api
```

#### Step 4: Deploy
- Click "Deploy"
- Vercel will build and deploy
- Get your URL: `https://your-app.vercel.app`

### Option 2: Netlify

1. Go to [Netlify](https://www.netlify.com/)
2. Sign up and connect GitHub
3. Click "Add new site" → "Import an existing project"
4. Select repository
5. Configure:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
6. Add environment variables in Site settings
7. Deploy

### Option 3: GitHub Pages

1. Install: `npm install gh-pages --save-dev`
2. Update `package.json`:
```json
{
  "homepage": "https://yourusername.github.io/repo-name",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```
3. Update `vite.config.js`:
```javascript
export default defineConfig({
  base: '/repo-name/',
  // ... other config
})
```
4. Deploy: `npm run deploy`

---

## 🔐 Security Checklist

### Backend Security
1. **Use HTTPS**: Ensure SSL certificate
2. **Helmet.js**: Add security headers
```bash
npm install helmet
```
```javascript
const helmet = require('helmet');
app.use(helmet());
```

3. **CORS Configuration**:
```javascript
const cors = require('cors');
app.use(cors({
  origin: process.env.CLIENT_URL,
  credentials: true
}));
```

4. **Rate Limiting**: Already configured in middleware

5. **Environment Variables**: Never commit `.env` file

6. **Input Validation**: Use express-validator

7. **SQL Injection Protection**: Mongoose handles this

8. **XSS Protection**: Sanitize user inputs

### Frontend Security
1. Never expose API keys
2. Validate user inputs
3. Use HTTPS only
4. Implement proper authentication checks
5. Handle errors gracefully

---

## 🔄 CI/CD Setup (Optional)

### GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [ main ]

jobs:
  deploy-backend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: cd backend && npm install
      - run: cd backend && npm test

  deploy-frontend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: cd frontend && npm install
      - run: cd frontend && npm run build
```

---

## 📊 Monitoring & Logging

### Backend Monitoring
1. **Render**: Built-in metrics dashboard
2. **LogRocket**: For error tracking
3. **Sentry**: For error monitoring

### Frontend Monitoring
1. **Vercel Analytics**: Built-in
2. **Google Analytics**: For user tracking
3. **Sentry**: For error tracking

---

## 🧪 Post-Deployment Testing

### Backend Tests
```bash
# Test API endpoints
curl https://your-backend-url.com/api/health

# Test authentication
curl -X POST https://your-backend-url.com/api/users/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"test123"}'
```

### Frontend Tests
1. Test all routes
2. Test authentication flow
3. Test CRUD operations
4. Test on different devices
5. Test on different browsers

---

## 🔧 Common Issues & Solutions

### Issue 1: CORS Errors
**Solution**: Update CORS configuration in backend
```javascript
app.use(cors({
  origin: process.env.CLIENT_URL || '*',
  credentials: true
}));
```

### Issue 2: Environment Variables Not Loading
**Solution**: 
- Verify variables are set in hosting platform
- Check variable names match exactly
- Restart the service after adding variables

### Issue 3: Build Fails
**Solution**:
- Check Node version compatibility
- Clear cache: `npm cache clean --force`
- Delete node_modules and reinstall

### Issue 4: Database Connection Fails
**Solution**:
- Verify MongoDB Atlas IP whitelist
- Check connection string format
- Ensure database user has proper permissions

---

## 📝 Maintenance

### Regular Tasks
1. Monitor error logs weekly
2. Update dependencies monthly
3. Backup database regularly
4. Review security updates
5. Monitor performance metrics

### Scaling Considerations
1. Upgrade hosting plan as needed
2. Implement caching (Redis)
3. Use CDN for static assets
4. Database indexing optimization
5. Load balancing for high traffic

---

## 🎉 Deployment Complete!

Your application is now live! Share these URLs:
- **Frontend**: https://your-app.vercel.app
- **Backend API**: https://your-app.onrender.com/api
- **Documentation**: Link to your API docs

Remember to:
- Monitor application health
- Keep dependencies updated
- Respond to user feedback
- Scale as needed