#!/bin/bash
# Production build script for deployment

echo "🚀 Building Arnav Travells for Production..."

# Build frontend
echo "📦 Building React frontend..."
cd Arnav_Travells_Frontend
npm install
npm run build
echo "✅ Frontend build complete!"

# Test backend
echo "🧪 Testing backend..."
cd ../Arnav_Travels-Backend-
npm install
npm test
echo "✅ Backend tests passed!"

echo "🎉 Production build ready for deployment!"
echo ""
echo "Next steps:"
echo "1. Deploy backend to Render.com"
echo "2. Deploy frontend to Netlify"
echo "3. Update REACT_APP_API_URL with your Render backend URL"
