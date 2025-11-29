# StudySearch Landing Page

A modern, responsive landing page for StudySearch - unified search across YouTube, GitHub, Scholar, and Kaggle.

## Features

- 🎨 Modern UI with animations
- 📧 Email waitlist with Resend
- 🎁 Referral system with MongoDB
- 🎥 Video demo section
- 📱 Fully responsive
- 🌙 Dark/Light mode support

## Tech Stack

- Next.js 16
- TypeScript
- Tailwind CSS
- Framer Motion
- MongoDB
- Resend (Email API)

## Getting Started

### Prerequisites

- Node.js 18+ or pnpm
- MongoDB Atlas account
- Resend account

### Installation

1. Clone the repository
2. Install dependencies:

   ```bash
   pnpm install
   ```

3. Create `.env.local` file:

   ```bash
   cp .env.example .env.local
   ```

4. Add your environment variables:

   ```
   RESEND_API_KEY=your_resend_api_key
   MONGODB_URI=your_mongodb_connection_string
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```

5. Run the development server:

   ```bash
   pnpm dev
   ```

6. Open [http://localhost:3000](http://localhost:3000)

## Deployment on Vercel

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables:
   - `RESEND_API_KEY`
   - `MONGODB_URI`
   - `NEXT_PUBLIC_APP_URL` (your production URL)
4. Deploy!

## Referral System

Users can refer friends and earn 1 year of Pro (free) after 5 successful referrals. All referral data is tracked in MongoDB.

## License

MIT
