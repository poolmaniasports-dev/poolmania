
export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-black text-white p-10">
      <h1 className="text-5xl font-bold mb-8">
        Competition Registration
      </h1>

      <div className="bg-zinc-900 p-8 rounded-3xl max-w-4xl">
        <p className="mb-6 text-zinc-300">
          Under-10 Kids Category • 50m Freestyle
        </p>

        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <div className="bg-zinc-800 p-4 rounded-2xl">
            <h3 className="font-bold">9:00 AM</h3>
            <p>10 Slots Maximum</p>
          </div>

          <div className="bg-zinc-800 p-4 rounded-2xl">
            <h3 className="font-bold">10:00 AM</h3>
            <p>10 Slots Maximum</p>
          </div>

          <div className="bg-zinc-800 p-4 rounded-2xl">
            <h3 className="font-bold">11:00 AM</h3>
            <p>10 Slots Maximum</p>
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <h2 className="text-2xl font-bold">Registration Fee</h2>
            <p className="text-zinc-300 mt-2">₹500 per participant</p>
          </div>

          <div>
            <h2 className="text-2xl font-bold">UPI Payment</h2>
            <p className="text-zinc-300 mt-2">
              UPI ID: vaibhavsingh97974@oksbi
            </p>
          </div>

          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLSfG3dOSj1EBWRjqV7FLF8-f36gjLsPr1vGuUMcRY_-c5HcvhQ/viewform?usp=publish-editor"
            target="_blank"
            className="inline-block bg-white text-black px-8 py-4 rounded-full font-semibold"
          >
            Open Registration Form
          </a>
        </div>
      </div>
    </div>
  )
}
