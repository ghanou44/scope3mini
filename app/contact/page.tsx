export default function ContactPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-6">
      <div className="max-w-xl w-full bg-slate-900 rounded-2xl shadow-xl p-8">
        <h1 className="text-4xl font-bold mb-4">
          📩 Contact
        </h1>

        <p className="text-gray-400 mb-8">
          Interested in Scope3 Mini or want to collaborate?
          Feel free to contact me.
        </p>

        <div className="space-y-6">

          <div>
            <h2 className="font-semibold text-green-400">
              Email
            </h2>

            <a
              href="mailto:kherachighanou@gmail.com"
              className="text-blue-400 hover:underline"
            >
              kherachighanou@gmail.com
            </a>
          </div>

          <div>
            <h2 className="font-semibold text-green-400">
              Telegram
            </h2>

            <a
              href="https://t.me/ghanou44"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:underline"
            >
              @ghanou44
            </a>
          </div>

        </div>
      </div>
    </main>
  );
}