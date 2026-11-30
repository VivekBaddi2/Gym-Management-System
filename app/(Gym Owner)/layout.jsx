import { Geist, Geist_Mono } from 'next/font/google'
import { requireAuth } from '../actions/auth'
import { redirect } from 'next/navigation'
import { connection } from 'next/server'
// import "./globals.css";
const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata = {
  title: 'Gym Management System - Owner Dashboard',
  description: '',
}

export const instant = false // do not load the pages in advance (to prevent pre-rendering issue)

export default async function GymOwnerLayout({ children }) {
  await connection() // do not load the code below this line ahead of time, load only when requested (to prevent pre-rendering issue)

  // Check if the gym owner is actually logged in or not, if not logged in then redirect to login page,
  // this prevents opening the dashboard page directly from url without login
  try {
    await requireAuth('gym-owner')
  } catch (error) {
    redirect('/authentication?type=login')
  }

  return <div className="h-full antialiased">{children}</div>
}
