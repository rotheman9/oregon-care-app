# Oregon Care Home Management System - Deployment Guide

## Quick Deploy to Vercel (Recommended)

### Option 1: One-Click Deploy with Neon Database

1. **Create a Neon Database**:
   - Go to [Neon Console](https://console.neon.tech/)
   - Sign up for a free account
   - Create a new project
   - Copy the connection string (it will look like: `postgresql://username:password@hostname/database?sslmode=require`)

2. **Deploy to Vercel**:
   - Click the "Deploy" button below
   - Connect your GitHub account
   - Add environment variables in Vercel dashboard:
     - `DATABASE_URL`: Your Neon connection string
     - `NEXTAUTH_SECRET`: Generate a random string (use: `openssl rand -base64 32`)
     - `NEXTAUTH_URL`: Your Vercel app URL (will be provided after deployment)

3. **Set up the database**:
   ```bash
   # After deployment, run these commands in Vercel's terminal or locally:
   npx prisma db push
   npx prisma db seed
   ```

### Option 2: Manual Setup

1. **Fork this repository** to your GitHub account

2. **Create a Neon database**:
   - Visit [Neon Console](https://console.neon.tech/)
   - Create a new project
   - Copy the connection string

3. **Deploy to Vercel**:
   ```bash
   # Install Vercel CLI
   npm install -g vercel
   
   # Deploy
   vercel --prod
   ```

4. **Set environment variables** in Vercel dashboard:
   - `DATABASE_URL`: Your Neon connection string
   - `NEXTAUTH_SECRET`: Generate with `openssl rand -base64 32`
   - `NEXTAUTH_URL`: Your deployed app URL

5. **Initialize database**:
   ```bash
   npx prisma db push
   npx prisma db seed
   ```

## Alternative: Supabase Database

If you prefer Supabase:

1. Go to [Supabase](https://supabase.com/)
2. Create a new project
3. Go to Settings > Database
4. Copy the connection string
5. Use it as `DATABASE_URL` in Vercel

## Environment Variables

Required environment variables for Vercel:

```
DATABASE_URL=postgresql://username:password@hostname/database?sslmode=require
NEXTAUTH_SECRET=your-secret-key-here
NEXTAUTH_URL=https://your-app.vercel.app
```

## Test Accounts

After seeding the database, use these test accounts:

- **Admin**: admin@oregoncarehomes.com / password123
- **Manager**: sarah.johnson@oregoncarehomes.com / password123
- **Nurse**: michael.chen@oregoncarehomes.com / password123
- **Staff**: emily.davis@oregoncarehomes.com / password123

## Local Development

For local development with cloud database:

1. Copy `env.local.example` to `.env.local`
2. Update `DATABASE_URL` with your Neon/Supabase connection string
3. Run:
   ```bash
   npm run dev
   ```

## Database Management

- **View data**: `npx prisma studio`
- **Reset database**: `npx prisma db push --force-reset`
- **Seed data**: `npx prisma db seed`

## Features Included

✅ **Complete Authentication System**
✅ **Role-based Access Control**
✅ **Facility Management**
✅ **Resident Management**
✅ **Medication Tracking**
✅ **Responsive Dashboard**
✅ **Real-time Statistics**
✅ **Production Ready**

The application is fully functional and ready for production use!
