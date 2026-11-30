import { Suspense } from 'react'
import { redirect } from 'next/navigation'
import AuthForm from './AuthForm'
import { requireAuth } from '../actions/auth'

export const instant = false // do not pre-render the page, wait until requireAuth() finishes its work

export default async function Authentication() {
  // -------
  // Redirect to the user dashboard if they are already logged in ( if token exists and is not expired )
  let user = null

  try {
    user = await requireAuth()
  } catch {
    // No valid session. Allow login/signup.
  }

  // Redirect only if the user is authenticated.
  if (user) {
    switch (user.role) {
      case 'gym-owner':
        redirect('/GymOwnerDashboard')

      case 'trainer':
        redirect('/GymTrainerDashboard')

      case 'member':
        redirect('/GymMemberDashboard')

      case 'staff':
        redirect('/GymStaffDashboard')
    }
  }
  // ------------

  return (
    <Suspense fallback={<p>Loading...</p>}>
      <AuthForm />
    </Suspense>
  )
}