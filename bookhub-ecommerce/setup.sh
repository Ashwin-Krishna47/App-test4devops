#!/bin/bash

# BookHub Local Setup Script

set -e

echo "🚀 Setting up BookHub Development Environment"

# Check prerequisites
echo "📋 Checking prerequisites..."
command -v docker >/dev/null 2>&1 || { echo "❌ Docker is required but not installed."; exit 1; }
command -v docker-compose >/dev/null 2>&1 || { echo "❌ Docker Compose is required but not installed."; exit 1; }

echo "✅ All prerequisites met!"

# Create .env files if they don't exist
if [ ! -f backend/.env ]; then
    echo "Creating backend/.env..."
    cat > backend/.env << EOF
DB_HOST=postgres
DB_PORT=5432
DB_NAME=bookhub
DB_USER=admin
DB_PASSWORD=admin123
JWT_SECRET=bookhub-secret-key-change-this-in-production-minimum-256-bits
EOF
fi

if [ ! -f frontend/.env ]; then
    echo "Creating frontend/.env..."
    cat > frontend/.env << EOF
VITE_API_URL=http://localhost:8080
EOF
fi

echo ""
echo "🐳 Starting Docker Compose..."
docker-compose up --build -d

echo ""
echo "⏳ Waiting for services to be healthy..."
sleep 10

# Wait for backend to be ready
echo "Waiting for backend..."
until curl -f http://localhost:8080/actuator/health 2>/dev/null; do
    echo -n "."
    sleep 2
done

echo ""
echo ""
echo "✅ Setup complete!"
echo ""
echo "📝 Access the application:"
echo "   Frontend: http://localhost:3000"
echo "   Backend API: http://localhost:8080"
echo "   API Docs: http://localhost:8080/swagger-ui.html"
echo "   PostgreSQL: localhost:5432"
echo ""
echo "👤 Default credentials:"
echo "   Admin: admin@bookhub.com / admin123"
echo "   User: user@bookhub.com / user123"
echo ""
echo "🛑 To stop: docker-compose down"
echo "🗑️  To remove volumes: docker-compose down -v"
