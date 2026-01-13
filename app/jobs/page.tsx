import { SignOutButton } from '@clerk/nextjs'

export default function Page() {
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Page Job</h1>
      <p>This is a protected page. You are signed in!</p>
      <SignOutButton>
        <button className="mt-4 px-4 py-2 bg-red-500 text-white rounded">
          Sign Out
        </button>
      </SignOutButton>
    </div>
  )
}