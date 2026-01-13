import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import LogoCard from "./components/landing/LogoCard";
import heroImage from "../public/hero-image.svg";
import Image from "next/image";

export default async function Home() {
  // Check if user is signed in - redirect to dashboard
  const { userId } = await auth();
  
  if (userId) {
    redirect("/jobs");
  }

  return (
    <div className="flex min-h-screen">
      {/* Left side - Content */}
      <div 
        className="flex w-1/2 items-center justify-center p-12 border-r-4"
        style={{ 
          backgroundColor: 'var(--component-bg)',
          borderColor: 'var(--text)',
          backgroundImage: `
            linear-gradient(rgba(17, 59, 50, 0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(17, 59, 50, 0.05) 1px, transparent 1px)
          `,
          backgroundSize: '30px 30px'
        }}
      >
        <LogoCard />
      </div>
      
      {/* Right side - Image with decorative elements */}
      <div 
        className="relative flex w-1/2 items-center justify-center p-12 overflow-hidden"
        style={{ 
          backgroundColor: 'var(--page-background)',
          backgroundImage: `
            linear-gradient(rgba(27, 166, 138, 0.15) 1px, transparent 1px),
            linear-gradient(90deg, rgba(27, 166, 138, 0.15) 1px, transparent 1px)
          `,
          backgroundSize: '30px 30px'
        }}
      >
        {/* Decorative shapes - randomly scattered */}
        
        {/* Star - top edge */}
        <svg 
          className="absolute top-[8%] left-[45%] w-8 h-8"
          viewBox="0 0 24 24" 
          fill="var(--text)"
        >
          <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z"/>
        </svg>
        
        {/* Rectangle - top right corner */}
        <div 
          className="absolute top-[12%] right-[15%] w-14 h-14 border-4 rotate-12"
          style={{ 
            borderColor: 'var(--text)',
            backgroundColor: 'var(--component-bg)',
          }}
        />
        
        {/* Small star - mid upper left */}
        <svg 
          className="absolute top-[28%] left-[18%] w-6 h-6"
          viewBox="0 0 24 24" 
          fill="var(--border)"
        >
          <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z"/>
        </svg>
        
        {/* Circle - center left */}
        <div 
          className="absolute top-[42%] left-[12%] w-10 h-10 rounded-full border-4"
          style={{ 
            borderColor: 'var(--text)',
            backgroundColor: 'transparent',
          }}
        />
        
        {/* Plus - upper center (behind image) */}
        <svg 
          className="absolute top-[35%] left-[50%] w-10 h-10 rotate-12"
          viewBox="0 0 24 24"
          fill="var(--border)"
        >
          <rect x="10" y="2" width="4" height="20"/>
          <rect x="2" y="10" width="20" height="4"/>
        </svg>
        
        {/* Tiny dot - center */}
        <div 
          className="absolute top-[50%] left-[35%] w-3 h-3 rounded-full"
          style={{ backgroundColor: 'var(--text)' }}
        />
        
        {/* Small rectangle - right side */}
        <div 
          className="absolute top-[48%] right-[10%] w-10 h-10 border-3 -rotate-6"
          style={{ 
            borderColor: 'var(--text)',
            backgroundColor: 'var(--border)',
          }}
        />
        
        {/* Squiggle - lower center (behind image) */}
        <svg 
          className="absolute top-[60%] left-[42%] w-20 h-6"
          viewBox="0 0 100 20"
          fill="none"
          stroke="var(--text)"
          strokeWidth="3"
        >
          <path d="M0 10 Q 10 0, 20 10 T 40 10 T 60 10 T 80 10 T 100 10"/>
        </svg>
        
        {/* Circle outline - lower left */}
        <div 
          className="absolute top-[72%] left-[20%] w-8 h-8 rounded-full border-3"
          style={{ 
            borderColor: 'var(--border)',
            backgroundColor: 'transparent',
          }}
        />
        
        {/* Star - bottom center */}
        <svg 
          className="absolute top-[82%] left-[55%] w-7 h-7"
          viewBox="0 0 24 24" 
          fill="var(--text)"
        >
          <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z"/>
        </svg>
        
        {/* Tiny dot - lower right */}
        <div 
          className="absolute top-[75%] right-[25%] w-4 h-4 rounded-full"
          style={{ backgroundColor: 'var(--component-bg)', border: '2px solid var(--text)' }}
        />
        
        {/* Rectangle - bottom right corner */}
        <div 
          className="absolute top-[85%] right-[12%] w-12 h-12 border-4 rotate-45"
          style={{ 
            borderColor: 'var(--text)',
            backgroundColor: 'transparent',
          }}
        />
        
        {/* Small star - bottom left edge */}
        <svg 
          className="absolute top-[88%] left-[15%] w-5 h-5"
          viewBox="0 0 24 24" 
          fill="var(--border)"
        >
          <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z"/>
        </svg>

        {/* Main image */}
        <Image 
  src={heroImage} 
  alt="Hero Image"
  className="relative z-10 w-full max-w-md -mt-16"
/>
      </div>
    </div>
  );
}