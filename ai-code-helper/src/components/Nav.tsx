"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut, useSession } from "next-auth/react";

export default function Nav() {
  const pathname = usePathname();
  const { data: session } = useSession();

  const linkClass = (path: string) =>
    `px-3 py-2 rounded-md ${pathname === path ? "bg-gray-900 text-white" : "text-gray-900 dark:text-gray-100 hover:bg-gray-200 dark:hover:bg-gray-800"}`;

  return (
    <nav className="w-full border-b border-gray-200 dark:border-gray-800">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center gap-3">
        <Link href="/" className="font-semibold">AI Code Helper</Link>
        <div className="flex-1" />
        {session ? (
          <>
            <Link href="/assistant" className={linkClass("/assistant")}>Assistant</Link>
            <Link href="/history" className={linkClass("/history")}>History</Link>
            <button onClick={() => signOut({ callbackUrl: "/" })} className="px-3 py-2 rounded-md bg-red-600 text-white">Logout</button>
          </>
        ) : (
          <>
            <Link href="/login" className={linkClass("/login")}>Login</Link>
            <Link href="/signup" className={linkClass("/signup")}>Sign Up</Link>
          </>
        )}
      </div>
    </nav>
  );
}