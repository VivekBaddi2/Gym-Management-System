'use client'

import { useSearchParams } from 'next/navigation'
import SignupForm from '../components/SignupForm'
import LoginForm from '../components/LoginForm'

export default function AuthForm() {
  const p = useSearchParams()
  const isSignup = p.get('type') === 'signup'

  return isSignup ? <SignupForm /> : <LoginForm />
}