
export default function EventsPage() {
  return (
    <div className="min-h-screen bg-black text-white p-10">
      <h1 className="text-5xl font-bold mb-10">Current Competition</h1>

      <div className="bg-zinc-900 rounded-3xl p-8 max-w-3xl">
        <h2 className="text-3xl font-bold">
          Kids Under-10 • 50m Freestyle
        </h2>

        <ul className="mt-6 space-y-3 text-zinc-300">
          <li>• Slot Duration: 30 Minutes</li>
          <li>• Maximum Participants: 10 Per Slot</li>
          <li>• Registration Fee: ₹500</li>
          <li>• Venue: Poolmania Aquatic Centre</li>
        </ul>
      </div>
    </div>
  )
}
