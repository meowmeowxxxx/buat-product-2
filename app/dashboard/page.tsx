"use client";
import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { db } from "@/lib/firebase";
import { collection, query, where, getDocs, deleteDoc, doc } from "firebase/firestore";
import Link from "next/link";

interface Product {
  id: string;
  name: string;
  status: string;
  viewCount: number;
  clickCount: number;
}

export default function DashboardPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/login");
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    const fetchProducts = async () => {
      if (!user) return;
      try {
        const q = query(collection(db, "products"), where("userId", "==", user.uid));
        const querySnapshot = await getDocs(q);
        const productsData = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        })) as Product[];
        setProducts(productsData);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchProducts();
    }
  }, [user]);

  if (authLoading || !user) return null;

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this product?")) return;
    try {
      await deleteDoc(doc(db, "products", id));
      setProducts(products.filter((p) => p.id !== id));
    } catch (error) {
      alert("Error deleting product.");
      console.error("Error deleting product:", error);
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-8 pt-24">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white">Dashboard</h1>
          <p className="text-zinc-400 mt-1">Manage your products and view analytics.</p>
        </div>
        <Link 
          href="/dashboard/products/new" 
          className="bg-white text-black px-6 py-2.5 rounded-full font-medium hover:bg-gray-200 transition-colors"
        >
          Add New Product
        </Link>
      </div>

      {loading ? (
        <div className="text-zinc-500">Loading products...</div>
      ) : products.length === 0 ? (
        <div className="text-center py-20 bg-zinc-900/30 rounded-2xl border border-white/5 border-dashed">
          <p className="text-zinc-400 mb-4">You haven't submitted any products yet.</p>
          <Link 
            href="/dashboard/products/new" 
            className="text-white hover:underline"
          >
            Submit your first product
          </Link>
        </div>
      ) : (
        <div className="grid gap-4">
          {products.map((product) => (
            <div key={product.id} className="bg-zinc-900/50 p-6 rounded-xl border border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 hover:border-white/10 transition-colors">
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-white mb-1">{product.name}</h3>
                <div className="flex gap-4 text-sm text-zinc-400">
                  <span className={`flex items-center gap-1.5 capitalize ${product.status === 'active' ? 'text-emerald-400' : 'text-amber-400'}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${product.status === 'active' ? 'bg-emerald-400' : 'bg-amber-400'}`}></span>
                    {product.status}
                  </span>
                  <span>{product.viewCount} views</span>
                  <span>{product.clickCount} clicks</span>
                </div>
              </div>
              <div className="flex gap-3 w-full sm:w-auto">
                <Link 
                  href={`/dashboard/products/${product.id}`}
                  className="flex-1 sm:flex-none text-center px-4 py-2 border border-white/10 rounded-lg text-zinc-300 hover:bg-white/5 transition-colors text-sm"
                >
                  Edit
                </Link>
                <Link 
                  href={`/payment/${product.id}`}
                  className="flex-1 sm:flex-none text-center px-4 py-2 bg-white/10 rounded-lg text-white hover:bg-white/20 transition-colors text-sm font-medium"
                >
                  Promote
                </Link>
                <button
                  onClick={() => handleDelete(product.id)}
                  className="flex-1 sm:flex-none text-center px-4 py-2 bg-red-500/10 rounded-lg text-red-400 hover:bg-red-500/20 transition-colors text-sm font-medium"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
