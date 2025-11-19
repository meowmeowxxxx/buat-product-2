"use client";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";

export default function Navbar() {
  const { user } = useAuth();

  return (
    <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-black/50 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link href="/" className="text-xl font-bold text-white tracking-tight">
            BuatProduct
          </Link>
          {/* Main navigation left, user actions right */}
          {user ? (
            <>
              <div className="flex gap-2 md:gap-4 items-center">
                <Link href="/products" className="text-sm text-zinc-300 hover:text-white transition-colors px-3 py-2 rounded-lg hover:bg-white/5">
                  Products
                </Link>
                <Link href="/pricing" className="text-sm text-zinc-300 hover:text-white transition-colors px-3 py-2 rounded-lg hover:bg-white/5">
                  Pricing
                </Link>
                <Link href="/past-launches" className="text-sm text-zinc-300 hover:text-white transition-colors px-3 py-2 rounded-lg hover:bg-white/5">
                  Past Launches
                </Link>
                <Link href="/contact" className="text-sm text-zinc-300 hover:text-white transition-colors px-3 py-2 rounded-lg hover:bg-white/5">
                  Contact Us
                </Link>
              </div>
              <div className="flex gap-2 md:gap-3 items-center">
                <Link href="/dashboard" className="text-sm text-zinc-400 hover:text-white transition-colors px-3 py-2 rounded-lg hover:bg-white/5">
                  Dashboard
                </Link>
                <Link href="/profile" className="text-sm text-zinc-400 hover:text-white transition-colors px-3 py-2 rounded-lg hover:bg-white/5">
                  Profile
                </Link>
                <Link 
                  href="/dashboard/products/new" 
                  className="text-sm bg-white text-black px-5 py-2 rounded-full font-bold hover:bg-gray-200 transition-colors shadow-sm border border-white/10"
                >
                  + Submit
                </Link>
                <button 
                  onClick={() => signOut(auth)} 
                  className="text-sm text-zinc-400 hover:text-white transition-colors px-3 py-2 rounded-lg hover:bg-white/5"
                >
                  Logout
                </button>
              </div>
            </>
          ) : (
            <div className="flex gap-2 md:gap-4 items-center">
              <Link href="/products" className="text-sm text-zinc-300 hover:text-white transition-colors px-3 py-2 rounded-lg hover:bg-white/5">
                Products
              </Link>
              <Link href="/pricing" className="text-sm text-zinc-300 hover:text-white transition-colors px-3 py-2 rounded-lg hover:bg-white/5">
                Pricing
              </Link>
              <Link href="/past-launches" className="text-sm text-zinc-300 hover:text-white transition-colors px-3 py-2 rounded-lg hover:bg-white/5">
                Past Launches
              </Link>
              <Link href="/contact" className="text-sm text-zinc-300 hover:text-white transition-colors px-3 py-2 rounded-lg hover:bg-white/5">
                Contact Us
              </Link>
              <Link 
                href="/login" 
                className="text-sm text-white hover:text-gray-300 transition-colors px-5 py-2 rounded-full font-bold bg-zinc-900 border border-white/10 shadow-sm"
              >
                Login
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
