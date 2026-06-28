# Deployment Guide

## Vercel Deployment (Recommended)

### One-Click Deploy

1. Push your code to GitHub/GitLab/Bitbucket
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your repository
5. Add environment variables (see below)
6. Click "Deploy"

### Environment Variables on Vercel

Add these in Vercel Dashboard → Settings → Environment Variables:

```
DATABASE_URL (Production PostgreSQL URL)
NEXTAUTH_URL (Your production domain)
NEXTAUTH_SECRET (Generate with: openssl rand -base64 32)
GOOGLE_CLIENT_ID
GOOGLE_CLIENT_SECRET
GITHUB_CLIENT_ID
GITHUB_CLIENT_SECRET
OPENAI_API_KEY
ANTHROPIC_API_KEY (optional)
GOOGLE_GEMINI_API_KEY (optional)
```

### Database Setup for Vercel

**Option 1: Vercel Postgres**
```bash
# Install Vercel CLI
npm i -g vercel

# Link project
vercel link

# Create Postgres database
vercel postgres create
```

**Option 2: External PostgreSQL**
- Use services like:
  - Supabase
  - Neon
  - Railway
  - AWS RDS
  - PlanetScale

Update `DATABASE_URL` with your provider's connection string.

### Custom Domain

1. Go to Vercel Dashboard → Your Project → Settings → Domains
2. Add your domain
3. Configure DNS records as instructed

## Manual Deployment

### Build the Application

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

### Docker Deployment

Create `Dockerfile`:

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

Build and run:

```bash
docker build -t ai-interview-platform .
docker run -p 3000:3000 --env-file .env.local ai-interview-platform
```

## Post-Deployment Checklist

- [ ] Set all environment variables
- [ ] Configure database
- [ ] Run `npx prisma db push` on production database
- [ ] Test authentication (Google/GitHub/Credentials)
- [ ] Verify AI integrations work
- [ ] Check all pages load correctly
- [ ] Test interview creation flow
- [ ] Verify email notifications (if enabled)
- [ ] Set up monitoring (Sentry, etc.)
- [ ] Configure analytics
- [ ] Set up backups

## Monitoring & Analytics

### Recommended Services

- **Error Tracking**: Sentry
- **Analytics**: Vercel Analytics, Google Analytics
- **Performance**: Vercel Speed Insights
- **Uptime**: UptimeRobot, Pingdom

### Logging

Vercel provides built-in logging. For external logging:

```typescript
// Example: Log to external service
console.log(JSON.stringify({
  level: 'info',
  message: 'Interview created',
  userId: session.user.id,
  timestamp: new Date().toISOString()
}));
```

## Scaling

### Database Optimization

- Add indexes to frequently queried fields
- Use connection pooling
- Enable read replicas for heavy read workloads
- Consider caching with Redis

### CDN & Caching

- Vercel Edge Network provides automatic CDN
- Cache static assets
- Use ISR (Incremental Static Regeneration) for dynamic content

### Load Balancing

- Vercel handles load balancing automatically
- For manual deployments, use nginx or cloud load balancers
