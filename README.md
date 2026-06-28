# AI Mock Interview Platform

Enterprise-grade AI-powered mock interview platform for technical and HR interviews.

## Features

- AI-Powered Interviews (Technical, HR, Behavioral, Coding, System Design)
- Voice-based interviews with speech recognition
- Resume analysis with ATS scoring
- Adaptive difficulty
- Real-time feedback and analytics
- Leaderboard and achievements
- Dark/Light mode
- Responsive design
- Admin panel

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript, TailwindCSS, Shadcn UI, Framer Motion
- **Backend**: Next.js API Routes, Server Actions, Prisma ORM
- **Database**: PostgreSQL
- **Authentication**: NextAuth v5 (Google, GitHub, Credentials)
- **AI**: OpenAI GPT, Claude, Gemini
- **Deployment**: Vercel Ready

## Getting Started

### Prerequisites

- Node.js 18+ 
- PostgreSQL database
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd ai-mock-interview
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

4. Update `.env.local` with your configuration.

5. Set up the database:
```bash
npx prisma db push
npx prisma generate
```

6. Seed the database (optional):
```bash
npm run db:seed
```

7. Run the development server:
```bash
npm run dev
```

8. Open [http://localhost:3000](http://localhost:3000)

## Environment Variables

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | PostgreSQL connection string |
| `NEXTAUTH_URL` | Application URL |
| `NEXTAUTH_SECRET` | NextAuth secret key |
| `GOOGLE_CLIENT_ID` | Google OAuth client ID |
| `GOOGLE_CLIENT_SECRET` | Google OAuth client secret |
| `GITHUB_CLIENT_ID` | GitHub OAuth client ID |
| `GITHUB_CLIENT_SECRET` | GitHub OAuth client secret |
| `OPENAI_API_KEY` | OpenAI API key |
| `ANTHROPIC_API_KEY` | Anthropic Claude API key |
| `GOOGLE_GEMINI_API_KEY` | Google Gemini API key |

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run db:push` | Push schema to database |
| `npm run db:migrate` | Run migrations |
| `npm run db:seed` | Seed database |
| `npm run db:studio` | Open Prisma Studio |

## Deployment

### Vercel

1. Push to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

## Project Structure

```
src/
├── app/                    # Next.js pages & API routes
│   ├── (auth)/            # Authentication pages
│   ├── (dashboard)/       # Dashboard pages
│   ├── (public)/          # Public pages
│   ├── admin/             # Admin panel
│   ├── api/               # API routes
│   ├── interview/         # Interview session
│   └── layout.tsx         # Root layout
├── components/            # React components
│   ├── ui/               # Shadcn UI components
│   ├── layout/           # Layout components
│   ├── landing/          # Landing page components
│   ├── dashboard/        # Dashboard components
│   └── shared/           # Shared components
├── hooks/                # Custom React hooks
├── lib/                  # Utilities & config
│   ├── constants/        # App constants
│   └── validators/       # Zod schemas
├── providers/            # React context providers
├── services/             # Business logic services
└── types/               # TypeScript types
```

## License

MIT
