// src/app/page.tsx
import Image from 'next/image'
import Nav from './components/nav'


export default function HomePage() {
  return (
    <div>
      <Nav />
      <main className="flex flex-col items-center justify-center min-h-screen p-8">
        <h1 className="text-4xl font-bold mb-6 text-center">Welcome to Welfare for Mankind</h1>

        <div className="w-64 h-64 mb-6 relative">
          <Image
            src="/walfare.png" // place this image in public/round-image.jpg
            alt="Welfare Image"
            fill
            className="rounded-full object-cover"
          />
        </div>

        <button className="bg-blue-600 text-white px-6 py-3 rounded-full hover:bg-blue-700 transition">
          Donate for Mankind
        </button>
      </main>
    </div>
  )
}
