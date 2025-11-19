"use client";
import Link from "next/link";

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-black pt-24 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-white">Admin Dashboard</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link href="/admin/products" className="bg-zinc-900/50 p-8 rounded-2xl border border-white/5 hover:border-white/20 transition-all hover:-translate-y-1 backdrop-blur-sm group">
            <h2 className="text-xl font-bold text-white mb-2 group-hover:text-white transition-colors">Manage Products</h2>
            <p className="text-zinc-400">Approve, reject, or delete products.</p>
          </Link>
          <Link href="/admin/users" className="bg-zinc-900/50 p-8 rounded-2xl border border-white/5 hover:border-white/20 transition-all hover:-translate-y-1 backdrop-blur-sm group">
            <h2 className="text-xl font-bold text-white mb-2 group-hover:text-white transition-colors">Manage Users</h2>
            <p className="text-zinc-400">View and manage user accounts.</p>
          </Link>
          <Link href="/admin/analytics" className="bg-zinc-900/50 p-8 rounded-2xl border border-white/5 hover:border-white/20 transition-all hover:-translate-y-1 backdrop-blur-sm group">
            <h2 className="text-xl font-bold text-white mb-2 group-hover:text-white transition-colors">Analytics</h2>
            <p className="text-zinc-400">View platform statistics.</p>
          </Link>
        </div>
      </div>
    </div>
  );
}
