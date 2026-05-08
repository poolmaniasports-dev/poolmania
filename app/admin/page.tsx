
export default function AdminPage() {
  return (
    <div className="min-h-screen bg-black text-white p-10">
      <h1 className="text-5xl font-bold mb-8">
        Pool Mania Admin Dashboard
      </h1>

      <div className="bg-zinc-900 p-8 rounded-3xl max-w-5xl">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-zinc-800 p-6 rounded-2xl">
            <h2 className="text-3xl font-bold">30</h2>
            <p>Total Slot Capacity</p>
          </div>

          <div className="bg-zinc-800 p-6 rounded-2xl">
            <h2 className="text-3xl font-bold">₹15,000</h2>
            <p>Maximum Revenue</p>
          </div>

          <div className="bg-zinc-800 p-6 rounded-2xl">
            <h2 className="text-3xl font-bold">3</h2>
            <p>Active Time Slots</p>
          </div>
        </div>

        <div className="mt-10">
          <h2 className="text-2xl font-bold mb-4">
            Google Sheet Backend
          </h2>

          <a
            href="https://docs.google.com/spreadsheets/d/1dHphR21vG1QvBvYhPczeMHew_nFXFcJJW9p173NinoM/edit?usp=drivesdk"
            target="_blank"
            className="inline-block bg-white text-black px-6 py-3 rounded-full font-semibold"
          >
            Open Registration Sheet
          </a>
        </div>
      </div>
    </div>
  )
}
