import { SignUp } from '@clerk/nextjs';

export default function SignUpPage() {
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
        <div className="text-center mb-8">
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
          <p 
            className="mt-2 text-lg"
            style={{ color: 'var(--text)', opacity: 0.8 }}
          >
            Create your account to get started.
          </p>
        </div>

        {/* Clerk SignUp Component with neobrutalist styling */}
        <SignUp 
          appearance={{
            elements: {
              rootBox: 'w-full',
              card: 'shadow-none border-4 rounded-none',
              headerTitle: 'text-xl font-bold',
              headerSubtitle: 'text-sm opacity-80',
              formButtonPrimary: 
                'rounded-none border-3 font-bold transition-all hover:-translate-y-1 hover:shadow-none',
              formFieldInput: 
                'rounded-none border-3 focus:ring-0',
              footerActionLink: 
                'font-semibold hover:opacity-80',
              dividerLine: 'bg-current opacity-20',
              dividerText: 'text-sm opacity-60',
              socialButtonsBlockButton: 
                'rounded-none border-3 font-semibold hover:-translate-y-0.5 transition-all',
            },
            variables: {
              colorPrimary: '#113B32',
              colorBackground: '#FFFB46',
              colorText: '#113B32',
              colorInputBackground: '#FFFFFF',
              colorInputText: '#113B32',
              borderRadius: '0px',
              fontFamily: 'var(--font-work), sans-serif',
            },
          }}
        />
      </div>
    </div>
  );
}
