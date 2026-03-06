# MyApp — AWS 3-Tier Architecture

A production-style REST API deployed on AWS.

## Architecture
```
User → CloudFront → EC2 (Node/Express) → RDS MySQL
                                       → S3 (file storage)
```

## Tech Stack
- Node.js + Express
- AWS EC2 (ap-south-1)
- AWS RDS MySQL
- AWS S3
- AWS CloudFront (CDN + HTTPS)
- PM2 (process manager)

## API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /health | Health check |
| GET | /users | Get all users |
| POST | /users | Create user |
| POST | /upload/:userId | Upload profile picture |

## Setup
```bash
npm install
cp .env.example .env   # fill in your values
node server.js
```
