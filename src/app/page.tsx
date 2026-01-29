import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      
      {/* ===== HERO / ABOUT SECTION ===== */}
      <section className="max-w-6xl mx-auto px-6 py-20 flex flex-col md:flex-row items-center gap-10">
        <Image
          src="/zeenatimage2.jpeg"
          alt="Zeenat Ismail"
          width={220}
          height={220}
          className="rounded-full border-4 border-sky-500"
        />

        <div>
          <h1 className="text-4xl font-bold mb-4">
            Hi, I'm <span className="text-sky-400">Zeenat BB</span>
          </h1>
          <p className="text-lg text-slate-300 max-w-xl">
            I’m an <span className="text-white font-semibold">AI Web Developer</span> who builds
            smart, fast and scalable web applications using
            Next.js, TypeScript, Tailwind CSS and AI tools.
          </p>
        </div>
      </section>

      {/* ===== PROJECTS SECTION ===== */}
      <section className="bg-slate-900 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-10 text-center">Projects</h2>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "AI Fee Management System",
                desc: "Automated student fee tracking & notifications"
              },
              {
                title: "AI Portfolio Website",
                desc: "Modern portfolio using Next.js & Tailwind"
              },
              {
                title: "Form Auto Submission App",
                desc: "Smart forms with Google Sheets integration"
              }
            ].map((project, index) => (
              <div
                key={index}
                className="bg-slate-800 rounded-xl p-6 hover:scale-105 transition"
              >
                <h3 className="text-xl font-semibold mb-2">
                  {project.title}
                </h3>
                <p className="text-slate-400">{project.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CONTACT SECTION ===== */}
      <section className="py-20">
        <div className="max-w-xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-6">Contact Me</h2>
          <p className="text-slate-400 mb-8">
            Have a project or idea? Let’s build something smart together 🚀
          </p>

          <form className="space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-3 rounded bg-slate-800 outline-none"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-3 rounded bg-slate-800 outline-none"
            />
            <textarea
              placeholder="Your Message"
              className="w-full p-3 rounded bg-slate-800 outline-none h-32"
            />
            <button
              className="w-full bg-sky-500 hover:bg-sky-600 text-black font-semibold py-3 rounded"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="text-center py-6 text-slate-500">
        © {new Date().getFullYear()} Zeenat Ismail — AI Web Developer
      </footer>
    </main>
  );
}
