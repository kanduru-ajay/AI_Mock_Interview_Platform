# Installation Guide

## Prerequisites

- Node.js 18+ 
- npm or yarn
- PostgreSQL 14+

## Quick Start

1. **Clone the repository**
```bash
git clone <repository-url>
cd ai-mock-interview-platform
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
```bash
cp .env.example .env.local
```

Edit `.env.local` and configure:
- `DATABASE_URL` - PostgreSQL connection string
- `NEXTAUTH_URL` - Your app URL (e.g., http://localhost:3000)
- `NEXTAUTH_SECRET` - Generate with: `openssl rand -base64 32`
- OAuth credentials (Google, GitHub)
- AI API keys (OpenAI, Anthropic, Google Gemini)

4. **Set up the database**
```bash
# Generate Prisma client
npx prisma generate

# Push schema to database
npx prisma db push

# Optional: Seed demo data
npm run db:seed
```

5. **Run development server**
```bash
npm run dev
```

6. **Open the app**
Navigate to [http://localhost:3000](http://localhost:3000)

## Database Setup

### PostgreSQL Installation

**macOS (Homebrew):**
```bash
brew install postgresql
brew services start postgresql
```

**Ubuntu/Debian:**
```bash
sudo apt update
sudo apt install postgresql
sudo systemctl start postgresql
```

### Create Database

```bash
createdb ai_interview_platform
# Or using psql
psql
CREATE DATABASE ai_interview_platform;
```

## Environment Variables

### Required Variables

```env
DATABASE_URL="postgresql://user:password@localhost:5432/ai_interview_platform"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-here"
```

### Optional Variables

```env
# Authentication
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"
GITHUB_CLIENT_ID="your-github-client-id"
GITHUB_CLIENT_SECRET="your-github-client-secret"

# AI Services
OPENAI_API_KEY="your-openai-key"
ANTHROPIC_API_KEY="your-anthropic-key"
GOOGLE_GEMINI_API_KEY="your-gemini-key"

# Redis (optional for caching)
REDIS_URL="redis://localhost:6379"
```

## Troubleshooting

### Prisma Client Issues
```bash
npx prisma generate
```

### Database Connection Issues
- Verify PostgreSQL is running
- Check DATABASE_URL format
- Ensure database exists

### Port Already in Use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
```
