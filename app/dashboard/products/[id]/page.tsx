"use client";
import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter, useParams } from "next/navigation";
import { db } from "@/lib/firebase";
import { doc, getDoc, updateDoc, deleteDoc } from "firebase/firestore";

export default function EditProductPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const params = useParams();
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  
  const [formData, setFormData] = useState({
    name: "",
    url: "",
    description: "",
    category: "ai-tools",
    logoURL: "",
  });

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/login");
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    const fetchProduct = async () => {
      if (!user || !params.id) return;
      try {
        const docRef = doc(db, "products", params.id as string);
        const docSnap = await getDoc(docRef);
        
        if (docSnap.exists()) {
          const data = docSnap.data();
          if (data.userId !== user.uid) {
            alert("Unauthorized");
            router.push("/dashboard");
            return;
          }
          setFormData({
            name: data.name,
            url: data.url,
            description: data.description,
            category: data.category,
            logoURL: data.logoURL || "",
          });
        } else {
          alert("Product not found");
          router.push("/dashboard");
        }
      } catch (error) {
        console.error("Error fetching product:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [user, params.id, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const docRef = doc(db, "products", params.id as string);
      await updateDoc(docRef, {
        ...formData,
        updatedAt: new Date(),
      });
      router.push("/dashboard");
    } catch (error) {
      console.error("Error updating document: ", error);
      alert("Error updating product. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this product?")) return;
    
    try {
      await deleteDoc(doc(db, "products", params.id as string));
      router.push("/dashboard");
    } catch (error) {
      console.error("Error deleting document: ", error);
      alert("Error deleting product.");
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  if (authLoading || loading) return <div className="p-8 text-center">Loading...</div>;

  return (
    <div className="max-w-2xl mx-auto p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-text-primary">Edit Product</h1>
        <button 
          onClick={handleDelete}
          className="text-red-500 hover:text-red-400 font-medium"
        >
          Delete Product
        </button>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-6 bg-bg-card p-6 rounded-lg border border-bg-secondary">
        <div>
          <label className="block text-sm font-medium text-text-secondary mb-2">Product Name</label>
          <input
            type="text"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            className="w-full bg-bg-primary border border-bg-secondary rounded-md p-3 text-text-primary focus:ring-2 focus:ring-accent focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-text-secondary mb-2">Website URL</label>
          <input
            type="url"
            name="url"
            required
            value={formData.url}
            onChange={handleChange}
            className="w-full bg-bg-primary border border-bg-secondary rounded-md p-3 text-text-primary focus:ring-2 focus:ring-accent focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-text-secondary mb-2">Description</label>
          <textarea
            name="description"
            required
            rows={4}
            value={formData.description}
            onChange={handleChange}
            className="w-full bg-bg-primary border border-bg-secondary rounded-md p-3 text-text-primary focus:ring-2 focus:ring-accent focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-text-secondary mb-2">Category</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="w-full bg-bg-primary border border-bg-secondary rounded-md p-3 text-text-primary focus:ring-2 focus:ring-accent focus:outline-none"
          >
            <option value="ai-tools">AI Tools</option>
            <option value="saas">SaaS</option>
            <option value="developer-tools">Developer Tools</option>
            <option value="design">Design</option>
            <option value="marketing">Marketing</option>
            <option value="productivity">Productivity</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-text-secondary mb-2">Logo URL (Optional)</label>
          <input
            type="url"
            name="logoURL"
            value={formData.logoURL}
            onChange={handleChange}
            className="w-full bg-bg-primary border border-bg-secondary rounded-md p-3 text-text-primary focus:ring-2 focus:ring-accent focus:outline-none"
          />
        </div>

        <div className="flex flex-col sm:flex-row gap-4 mt-10">
          <button
            type="button"
            onClick={() => router.back()}
            className="flex-1 py-3 rounded-xl font-semibold border border-white/10 bg-zinc-900 text-white hover:bg-zinc-800 hover:border-white/20 transition-all shadow-sm"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="flex-1 py-3 rounded-xl font-semibold bg-gradient-to-r from-white to-zinc-300 text-black hover:from-zinc-200 hover:to-white transition-all shadow-sm disabled:opacity-50"
          >
            {submitting ? "Saving..." : "Save Changes"}
          </button>
          <button
            type="button"
            onClick={handleDelete}
            className="flex-1 py-3 rounded-xl font-semibold bg-gradient-to-r from-red-500 to-red-700 text-white hover:from-red-600 hover:to-red-800 transition-all shadow-sm"
          >
            Delete
          </button>
        </div>
      </form>
    </div>
  );
}