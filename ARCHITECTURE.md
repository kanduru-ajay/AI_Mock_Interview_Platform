# Architecture Documentation

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        Client Layer                          │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │   React UI   │  │  Shadcn UI   │  │  TailwindCSS │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                    Next.js Application                       │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │  App Router  │  │   SSR/SSG    │  │  API Routes  │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
└─────────────────────────────────────────────────────────────┘
                            │
            ┌───────────────┼───────────────┐
            ▼               ▼               ▼
┌───────────────┐  ┌───────────────┐  ┌───────────────┐
│  PostgreSQL   │  │   NextAuth    │  │  AI Services  │
│   Database    │  │     v5        │  │  (OpenAI, etc)│
└───────────────┘  └───────────────┘  └───────────────┘
```

## Technology Stack

### Frontend
- **Next.js 15** - React framework with App Router
- **React 19** - UI library
- **TypeScript** - Type safety
- **TailwindCSS** - Utility-first CSS
- **Shadcn UI** - Component library
- **Framer Motion** - Animations
- **TanStack Query** - Data fetching
- **React Hook Form** - Form handling
- **Zod** - Schema validation

### Backend
- **Next.js API Routes** - Serverless functions
- **Prisma ORM** - Database toolkit
- **NextAuth v5** - Authentication
- **Server Actions** - Server-side mutations

### Database
- **PostgreSQL** - Primary database
- **Prisma** - Schema management & migrations

### AI Integration
- **OpenAI GPT** - Question generation & evaluation
- **Anthropic Claude** - Alternative AI model
- **Google Gemini** - Additional AI option

## Folder Structure

```
src/
├── app/                      # Next.js App Router
│   ├── (auth)/              # Auth routes group
│   ├── (dashboard)/         # Dashboard routes group
│   ├── (public)/            # Public pages
│   ├── admin/               # Admin panel
│   ├── api/                 # API routes
│   │   ├── auth/           # Authentication
│   │   ├── interviews/     # Interview CRUD
│   │   ├── ai/            # AI services
│   │   └── leaderboard/   # Leaderboard
│   └── interview/           # Interview session
├── components/              # React components
│   ├── ui/                 # Shadcn UI primitives
│   ├── layout/             # Layout components
│   ├── landing/            # Landing page sections
│   ├── dashboard/          # Dashboard components
│   └── shared/             # Reusable components
├── hooks/                  # Custom React hooks
├── lib/                    # Utilities & config
│   ├── constants/         # App constants
│   ├── validators/        # Zod schemas
│   ├── auth.ts           # NextAuth config
│   ├── prisma.ts         # Prisma client
│   └── utils.ts          # Helper functions
├── providers/             # Context providers
├── services/              # Business logic
└── types/                 # TypeScript types
```

## Database Schema

### Core Models

#### User
- Authentication & profile data
- Subscription plan
- Interview statistics

#### Interview
- Interview metadata
- Status tracking
- Configuration

#### Question
- Interview questions
- User answers
- Scores

#### Feedback
- AI-generated feedback
- Performance metrics
- Improvement suggestions

#### Resume
- Uploaded resumes
- ATS scores
- Parsed data

### Relationships

```
User 1:N Interview
Interview 1:N Question
Interview 1:1 Feedback
User 1:N Resume
User 1:N Certificate
User 1:N Notification
```

## API Architecture

### REST Endpoints

```
POST   /api/auth/register        # User registration
GET    /api/interviews           # List interviews
POST   /api/interviews           # Create interview
GET    /api/interviews/:id       # Get interview
PUT    /api/interviews/:id       # Update interview
DELETE /api/interviews/:id       # Delete interview
POST   /api/ai/generate-questions # Generate questions
POST   /api/ai/evaluate-answer   # Evaluate answer
POST   /api/ai/feedback          # Generate feedback
GET    /api/leaderboard          # Get leaderboard
```

### Authentication Flow

1. User registers/logs in via OAuth or credentials
2. NextAuth creates JWT token
3. Token stored in httpOnly cookie
4. Middleware validates token on protected routes
5. Session data available in server components

## Security Measures

- **Authentication**: JWT tokens with NextAuth
- **Authorization**: Role-based access control (RBAC)
- **Input Validation**: Zod schemas
- **SQL Injection**: Prisma parameterized queries
- **XSS Protection**: React escaping + CSP headers
- **CSRF Protection**: NextAuth built-in
- **Rate Limiting**: API route middleware
- **Environment Variables**: All secrets in .env

## Performance Optimizations

- **Static Generation**: Public pages pre-rendered
- **Server Components**: Minimize client JS
- **Image Optimization**: Next.js Image component
- **Code Splitting**: Automatic by Next.js
- **Caching**: React Query + HTTP caching
- **Lazy Loading**: Dynamic imports for heavy components

## Deployment Architecture

```
┌─────────────┐
│   Vercel    │
│   CDN Edge  │
└──────┬──────┘
       │
       ▼
┌─────────────┐
│  Next.js    │
│  Serverless │
└──────┬──────┘
       │
       ▼
┌─────────────┐
│ PostgreSQL  │
│  Database   │
└─────────────┘
```

## Scalability Considerations

### Horizontal Scaling
- Stateless API routes
- Database connection pooling
- CDN for static assets

### Database Scaling
- Read replicas
- Index optimization
- Query optimization
- Connection pooling (PgBouncer)

### Caching Strategy
- React Query for client-side caching
- Redis for server-side caching
- CDN for static content
- ISR for dynamic pages

## Monitoring & Logging

### Metrics to Track
- API response times
- Error rates
- Database query performance
- User engagement
- AI API usage

### Tools
- Vercel Analytics
- Sentry for error tracking
- Database monitoring
- Custom logging
