
export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      <section className="flex flex-col items-center justify-center h-screen text-center p-6">
        <h1 className="text-7xl font-bold tracking-tight">
          POOL MANIA
        </h1>

        <p className="mt-6 text-xl max-w-2xl text-zinc-300">
          Premium swimming championship platform for future athletes.
        </p>

        <div className="mt-10 flex gap-4">
          <a
            href="/register"
            className="bg-white text-black px-8 py-4 rounded-full font-semibold"
          >
            Register Now
          </a>

          <a
            href="/events"
            className="border border-white px-8 py-4 rounded-full"
          >
            View Events
          </a>
        </div>
      </section>
    </main>
  )
}
