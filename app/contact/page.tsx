export default function ContactPage() {
  return (
    <div className="min-h-screen bg-black pt-24 px-4 text-white flex flex-col items-center justify-center">
      <h1 className="text-4xl font-bold mb-6">Contact Us</h1>
      <p className="text-zinc-400 max-w-xl text-center mb-8">Have questions, feedback, or want to partner? Reach out to us below.</p>
      <div className="bg-zinc-900/50 border border-white/10 rounded-2xl p-8 w-full max-w-lg">
        <form className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-2">Your Email</label>
            <input type="email" className="w-full bg-black/50 border border-white/10 rounded-xl p-4 text-white placeholder-zinc-600 focus:border-white/30 focus:ring-0 focus:outline-none transition-colors" placeholder="you@example.com" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-2">Message</label>
            <textarea className="w-full bg-black/50 border border-white/10 rounded-xl p-4 text-white placeholder-zinc-600 focus:border-white/30 focus:ring-0 focus:outline-none transition-colors resize-none" rows={4} placeholder="How can we help you?" required />
          </div>
          <button type="submit" className="w-full bg-white text-black py-4 rounded-xl font-bold hover:bg-zinc-200 transition-all">Send</button>
        </form>
      </div>
    </div>
  );
}
