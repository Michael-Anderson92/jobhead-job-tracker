import { Waitlist } from '@clerk/nextjs';
import Link from 'next/link';

export default function JoinTheWaitlistPage() {
  return (
    <div 
      className="flex min-h-screen items-center justify-center p-4"
      style={{ 
        backgroundColor: 'var(--page-background)',
        backgroundImage: `
          linear-gradient(rgba(27, 166, 138, 0.15) 1px, transparent 1px),
          linear-gradient(90deg, rgba(27, 166, 138, 0.15) 1px, transparent 1px)
        `,
        backgroundSize: '30px 30px'
      }}
    >
      <div className="w-full max-w-md">
        {/* Logo Header */}
        <Link href="/" className="block text-center mb-8 hover:opacity-80 transition-opacity">
          <span
            style={{
              fontFamily: 'var(--font-archivo)',
              fontSize: '2.5rem',
              color: 'var(--text)',
              letterSpacing: '0.05em',
              fontWeight: 700,
            }}
          >
            JOBHEAD
          </span>
        </Link>

        {/* Waitlist Card */}
        <div 
          className="border-4 p-8"
          style={{ 
            backgroundColor: 'var(--component-bg)',
            borderColor: 'var(--text)',
            boxShadow: '6px 6px 0px var(--text)',
          }}
        >
          <h1 
            className="text-2xl font-bold mb-2"
            style={{ color: 'var(--text)' }}
          >
            Join the Waitlist 🚀
          </h1>
          <p 
            className="mb-6"
            style={{ color: 'var(--text)', opacity: 0.8 }}
          >
            Be the first to know when JobHead launches. Get early access and help shape the future of job tracking.
          </p>

          {/* Clerk Waitlist Component with neobrutalist styling */}
          <Waitlist 
            appearance={{
              elements: {
                rootBox: 'w-full',
                card: 'shadow-none border-0 rounded-none p-0 bg-transparent',
                headerTitle: 'hidden',
                headerSubtitle: 'hidden',
                formButtonPrimary: 
                  'rounded-none border-3 font-bold transition-all hover:-translate-y-1 hover:shadow-none',
                formFieldInput: 
                  'rounded-none border-3 focus:ring-0',
              },
              variables: {
                colorPrimary: '#113B32',
                colorBackground: 'transparent',
                colorText: '#113B32',
                colorInputBackground: '#FFFFFF',
                colorInputText: '#113B32',
                borderRadius: '0px',
                fontFamily: 'var(--font-work), sans-serif',
              },
            }}
          />
        </div>

        {/* Back to home link */}
        <p 
          className="text-center mt-6"
          style={{ color: 'var(--text)', opacity: 0.7 }}
        >
          <Link 
            href="/" 
            className="underline hover:opacity-80 transition-opacity font-medium"
          >
            ← Back to home
          </Link>
        </p>
      </div>
    </div>
  );
}
