// src/app/about/page.tsx

import Image from 'next/image'
import Nav from '../components/nav'

export default function AboutPage() {
  return (
    <div>
      <Nav />
      <main className="p-8">
        <h1 className="text-3xl font-bold mb-6">About Us</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Image src="/aha.jpg" alt="About 1" width={400} height={300} className="object-cover w-full" />
          <Image src="/z.jpg" alt="About 2" width={400} height={300} className="object-cover w-full" />
          <Image src="/i.jpg" alt="About 3" width={400} height={300} className="object-cover w-full" />
        </div>
      </main>
    </div>
  )
}
