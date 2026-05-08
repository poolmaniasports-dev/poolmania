
export default function ContactPage() {
  return (
    <div className="min-h-screen bg-black text-white p-10">
      <h1 className="text-5xl font-bold mb-10">Contact</h1>

      <div className="bg-zinc-900 rounded-3xl p-8 max-w-3xl space-y-4">
        <p><strong>Venue:</strong> Poolmania Aquatic Centre</p>

        <p>
          Near Railway Station Road, Udhampur,
          Jammu and Kashmir, India
        </p>

        <p><strong>Phone:</strong> 9797448143</p>

        <p><strong>Email:</strong> poolmaniasports@gmail.com</p>

        <p><strong>Instagram:</strong> @pool_mania_sports</p>

        <a
          href="https://chat.whatsapp.com/CXlEPMYqKnm9bQpPtgjBRs"
          target="_blank"
          className="inline-block mt-4 bg-green-500 text-black px-6 py-3 rounded-full font-semibold"
        >
          Join WhatsApp Group
        </a>
      </div>
    </div>
  )
}
