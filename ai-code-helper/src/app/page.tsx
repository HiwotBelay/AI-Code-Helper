import Link from "next/link";

export default function Home() {
  return (
    <div className="max-w-4xl mx-auto p-8">
      <h1 className="text-4xl font-bold mb-4">AI Code Helper</h1>
      <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
        Ask coding questions and get instant AI-generated answers and code snippets. Sign in to start chatting with the assistant and view your history.
      </p>
      <div className="flex gap-3">
        <Link href="/login" className="px-4 py-2 bg-blue-600 text-white rounded">Login</Link>
        <Link href="/signup" className="px-4 py-2 border rounded">Sign Up</Link>
      </div>
    </div>
  );
}
