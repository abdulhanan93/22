// src/app/contact/page.tsx

import Nav from "../components/nav";


export default function ContactPage() {
  return (
    <div>
      <Nav />
      <main className="p-8">
        <h1 className="text-3xl font-bold mb-4">Contact Us</h1>
        <form className="max-w-md space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-2 border border-gray-300 rounded"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-2 border border-gray-300 rounded"
          />
          <textarea
            placeholder="Your Message"
            className="w-full p-2 border border-gray-300 rounded"
            rows={4}
          ></textarea>
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
          >
            Send Message
          </button>
        </form>
      </main>
    </div>
  )
}
