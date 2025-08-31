# 🚀 Free Deployment Guide

## Backend Deployment (Render.com)
1. Go to https://render.com
2. Connect GitHub repo: `ArnavSinghRawat18/Arnav_Travells_FullStack`
3. Create new Web Service
4. Settings:
   - **Root Directory**: `Arnav_Travels-Backend-`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Node Version**: 22

5. Environment Variables (Add in Render dashboard):
   ```
   DATABASE_URL=mongodb+srv://rawatarnav180505:Arnav123@travelappdb.dj7lg0r.mongodb.net/TravelAppDB?retryWrites=true&w=majority&appName=TravelAppDB
   ACCESS_TOKEN=c2f972eeb4f0c39485b6778bf0d904a6a61e5eb166ff1b178206fbcc5513a6bb83cf94655c7f70eddb65203a86d6e50e907ac355904cb9cd3de22889ee4d5b5a
   PASSWORD_SECRET_KEY=8abcb4ec982c097b82a2ffce352802dd5fb949b8d5cebe8708bf8cb3806adb9c4d3cba801ab492e384504a59f07f6517084d7a96ce173f5c5ad6f76d9cbfb462
   NODE_ENV=production
   PORT=3500
   ```

## Frontend Deployment (Netlify)
1. Go to https://netlify.com
2. Connect GitHub repo: `ArnavSinghRawat18/Arnav_Travells_FullStack`
3. Build Settings:
   - **Base Directory**: `Arnav_Travells_Frontend`
   - **Build Command**: `npm run build`
   - **Publish Directory**: `Arnav_Travells_Frontend/build`

4. Environment Variables (Add in Netlify dashboard):
   ```
   REACT_APP_API_URL=https://your-backend-name.onrender.com
   REACT_APP_API_BASE=https://your-backend-name.onrender.com
   NODE_ENV=production
   ```

## Alternative: Vercel Frontend Deployment
1. Go to https://vercel.com
2. Import GitHub repo
3. Framework Preset: Create React App
4. Root Directory: `Arnav_Travells_Frontend`
5. Environment Variables: Same as Netlify

## Database (Already Setup)
✅ MongoDB Atlas Free Tier: 512MB storage
✅ Connection string already in your my.env

## 💡 Cost Breakdown (100% FREE):
- **Render Backend**: Free tier (sleeps after 15min)
- **Netlify/Vercel Frontend**: Free tier (generous limits)
- **MongoDB Atlas**: Free tier (512MB)
- **Custom Domain**: Free with Netlify/Vercel

## 🚨 Important Notes:
1. **Render free tier sleeps** - first request may be slow (15-30 seconds)
2. **Update CORS settings** when you get your Netlify URL
3. **Environment variables** must be set in each platform's dashboard
4. **Build folder** is already gitignored for security
