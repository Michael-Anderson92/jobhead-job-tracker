import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server'

// Define protected routes that require authentication
const isProtectedRoute = createRouteMatcher([
  '/jobs(.*)',
  '/notes(.*)',
  '/dashboard(.*)',
  '/settings(.*)',
  '/api/jobs(.*)',
  '/api/notes(.*)',
  '/api/user(.*)',
])

// Define public routes that should always be accessible
const isPublicRoute = createRouteMatcher([
  '/',
  '/sign-in(.*)',
  '/sign-up(.*)',
  '/waitlist(.*)',
  '/join-the-waitlist(.*)',
  '/api/webhook(.*)', // For Clerk webhooks
])

export default clerkMiddleware(async (auth, req) => {
  // Protect routes that match the protected pattern
  if (isProtectedRoute(req)) {
    await auth.protect()
  }
}, {
  // Enable debug mode in development for easier troubleshooting
  debug: process.env.NODE_ENV === 'development',
})

export const config = {
  matcher: [
    // Skip Next.js internals and static files, unless found in search params
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Always run for API routes
    '/(api|trpc)(.*)',
  ],
}
