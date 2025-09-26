# Oregon Care Home Management System

A comprehensive care home management system built with Next.js 14, TypeScript, Prisma, and NextAuth.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-username/oregon-care-app&env=DATABASE_URL,NEXTAUTH_SECRET,NEXTAUTH_URL&envDescription=Database%20URL%20from%20Neon%20or%20Supabase%20and%20NextAuth%20configuration)

## Features

- **Authentication**: Secure login with NextAuth
- **User Management**: Role-based access (Admin, Manager, Nurse, Staff)
- **Facility Management**: Track multiple care facilities
- **Resident Management**: Complete resident profiles and medical information
- **Medication Tracking**: Monitor medications and prescriptions
- **Dashboard**: Real-time overview of facilities, residents, and medications

## Tech Stack

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes, Prisma ORM
- **Database**: PostgreSQL (Neon/Supabase)
- **Authentication**: NextAuth.js
- **Styling**: Tailwind CSS with custom components
- **Deployment**: Vercel

## 🚀 Quick Deploy (Recommended)

### One-Click Deploy with Vercel

1. **Click the "Deploy with Vercel" button above**
2. **Create a free Neon database**:
   - Go to [Neon Console](https://console.neon.tech/)
   - Create a new project
   - Copy the connection string
3. **Add environment variables in Vercel**:
   - `DATABASE_URL`: Your Neon connection string
   - `NEXTAUTH_SECRET`: Generate with `openssl rand -base64 32`
   - `NEXTAUTH_URL`: Your Vercel app URL
4. **Deploy and set up database**:
   ```bash
   npx prisma db push
   npx prisma db seed
   ```

## Local Development

### 1. Environment Setup

Copy the environment variables:
```bash
cp env.example .env
```

Update the `.env` file with your database URL and NextAuth secret.

### 2. Database Setup

Start PostgreSQL with Docker:
```bash
npm run docker:up
```

Generate Prisma client and run migrations:
```bash
npm run db:generate
npm run db:push
```

Seed the database with test data:
```bash
npm run db:seed
```

### 3. Start Development Server

```bash
npm run dev
```

Visit `http://localhost:3000` to see the application.

## Test Accounts

The seed script creates the following test accounts:

- **Admin**: admin@oregoncarehomes.com / password123
- **Manager**: sarah.johnson@oregoncarehomes.com / password123
- **Nurse**: michael.chen@oregoncarehomes.com / password123
- **Staff**: emily.davis@oregoncarehomes.com / password123

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run db:generate` - Generate Prisma client
- `npm run db:push` - Push schema to database
- `npm run db:seed` - Seed database with test data
- `npm run db:studio` - Open Prisma Studio
- `npm run docker:up` - Start PostgreSQL with Docker
- `npm run docker:down` - Stop Docker containers

## Database Schema

The system includes the following main entities:

- **Users**: Staff members with role-based access
- **Organizations**: Care home organizations
- **Facilities**: Individual care facilities
- **Residents**: Care home residents with medical information
- **Medications**: Resident medication tracking

## Project Structure

```
oregon-care-app/
├── app/                    # Next.js app directory
│   ├── api/auth/          # NextAuth API routes
│   ├── dashboard/         # Dashboard page
│   ├── login/            # Login page
│   └── layout.tsx        # Root layout
├── components/           # React components
├── lib/                  # Utility libraries
├── prisma/               # Database schema and migrations
├── types/                # TypeScript type definitions
└── docker-compose.yml    # PostgreSQL setup
```

## Development

The application is ready for immediate testing. The database will be seeded with:

- 1 organization (Oregon Care Homes)
- 4 users with different roles
- 2 facilities (Sunset Manor, Riverside Care Center)
- 5 residents with complete profiles
- 5 active medications

All data is interconnected and ready for testing the full functionality of the care home management system.
