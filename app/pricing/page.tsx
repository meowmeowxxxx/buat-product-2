export default function PricingPage() {
  return (
    <div className="min-h-screen bg-black pt-24 px-4 text-white flex flex-col items-center justify-center">
      <h1 className="text-4xl font-bold mb-6">Pricing</h1>
      <p className="text-zinc-400 max-w-xl text-center mb-8">BuatProduct is free to use for discovering and listing products. Premium features for product promotion and analytics are coming soon.</p>
      <div className="bg-zinc-900/50 border border-white/10 rounded-2xl p-8 w-full max-w-lg text-center">
        <h2 className="text-2xl font-semibold mb-2">Free</h2>
        <p className="text-zinc-400 mb-4">List unlimited products, access the full directory, and connect with the community.</p>
        <span className="text-4xl font-bold">$0</span>
      </div>
    </div>
  );
}
