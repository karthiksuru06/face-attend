# 🐳 Docker Deployment Guide

Run the Face Recognition Attendance System using Docker for easy deployment and consistency across environments.

## Prerequisites

- Docker installed ([Get Docker](https://docs.docker.com/get-docker/))
- Docker Compose installed (usually comes with Docker Desktop)

## Quick Start

### 1. Build and Run with Docker Compose

From the project root directory:

```bash
docker-compose up --build
```

This will:
- Build both frontend and backend containers
- Start the services
- Create necessary volumes for data persistence

### 2. Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **API Docs**: http://localhost:8000/docs

### 3. Stop the Services

```bash
docker-compose down
```

To remove volumes as well:
```bash
docker-compose down -v
```

## Manual Docker Commands

### Build Images Separately

**Backend**:
```bash
cd backend
docker build -t faceattend-backend .
```

**Frontend**:
```bash
cd frontend
docker build -t faceattend-frontend .
```

### Run Containers Separately

**Backend**:
```bash
docker run -d \
  --name faceattend-backend \
  -p 8000:8000 \
  -v $(pwd)/backend/database:/app/database \
  -v $(pwd)/backend/faces:/app/faces \
  faceattend-backend
```

**Frontend**:
```bash
docker run -d \
  --name faceattend-frontend \
  -p 3000:3000 \
  -e NEXT_PUBLIC_API_URL=http://localhost:8000 \
  faceattend-frontend
```

## Environment Variables

Create a `.env` file in the project root:

```env
# Admin credentials
ADMIN_USERNAME=admin
ADMIN_PASSWORD=admin123

# JWT Secret (generate a secure one)
SECRET_KEY=your-super-secret-key-here

# Database (if using PostgreSQL)
# DATABASE_URL=postgresql://user:password@localhost/dbname
```

## Data Persistence

Docker Compose automatically creates volumes for:
- `database/` - SQLite database
- `faces/` - Stored face images

These are persisted even when containers are stopped.

## Production Deployment

### Recommended Changes

1. **Use PostgreSQL instead of SQLite**:
   ```yaml
   services:
     database:
       image: postgres:15
       environment:
         POSTGRES_DB: attendance
         POSTGRES_USER: your_user
         POSTGRES_PASSWORD: your_password
       volumes:
         - postgres_data:/var/lib/postgresql/data
   ```

2. **Add Nginx as reverse proxy**:
   ```yaml
   services:
     nginx:
       image: nginx:alpine
       ports:
         - "80:80"
         - "443:443"
       volumes:
         - ./nginx.conf:/etc/nginx/nginx.conf
   ```

3. **Use production builds**:
   - Set `NODE_ENV=production`
   - Use Gunicorn for backend
   - Enable HTTPS

### Security Considerations

- Change default admin credentials
- Use strong SECRET_KEY
- Enable HTTPS/SSL
- Use environment-specific .env files
- Implement rate limiting
- Regular security updates

## Troubleshooting

### Container won't start
```bash
# Check logs
docker-compose logs backend
docker-compose logs frontend

# Rebuild without cache
docker-compose build --no-cache
```

### Port already in use
```bash
# Change ports in docker-compose.yml
ports:
  - "8001:8000"  # Backend
  - "3001:3000"  # Frontend
```

### Database issues
```bash
# Reset database
docker-compose down -v
docker-compose up --build
```

### Camera not accessible
- Camera access works in browsers, not in containers
- The frontend runs in the browser, so camera access works normally
- Only the backend runs in a container

## Scaling

### Horizontal Scaling

```bash
# Scale backend to 3 instances
docker-compose up --scale backend=3
```

### Load Balancing

Add Nginx load balancer:
```nginx
upstream backend {
    server backend:8000;
    server backend:8000;
    server backend:8000;
}
```

## Monitoring

### View Logs

```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f backend
docker-compose logs -f frontend
```

### Resource Usage

```bash
docker stats
```

## Cleanup

### Remove all containers and images
```bash
# Stop containers
docker-compose down

# Remove images
docker rmi faceattend-backend faceattend-frontend

# Clean up unused resources
docker system prune -a
```

## CI/CD Integration

### GitHub Actions Example

```yaml
name: Build and Push Docker Images

on:
  push:
    branches: [ main ]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2

      - name: Build Backend
        run: docker build -t faceattend-backend ./backend

      - name: Build Frontend
        run: docker build -t faceattend-frontend ./frontend

      - name: Push to Registry
        run: |
          docker tag faceattend-backend your-registry/faceattend-backend
          docker push your-registry/faceattend-backend
```

## Benefits of Docker Deployment

✅ **Consistency** - Same environment everywhere
✅ **Isolation** - No dependency conflicts
✅ **Portability** - Deploy anywhere Docker runs
✅ **Scalability** - Easy to scale services
✅ **Reproducibility** - Identical builds every time

---

Need help? Check the main [README.md](README.md) or open an issue.
