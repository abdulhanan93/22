// src/app/components/Nav.tsx
'use client'

import Link from 'next/link'

export default function Nav() {
  return (
    <nav className="flex gap-4 p-4 bg-gray-100 shadow">
      <Link href="/" className="text-blue-600 hover:underline">Home</Link>
      <Link href="/about" className="text-blue-600 hover:underline">About</Link>
      <Link href="/contact" className="text-blue-600 hover:underline">Contact</Link>
    </nav>
  )
}
