"use client";
import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { db } from "@/lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

export default function NewProductPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  
  const [formData, setFormData] = useState({
    name: "",
    url: "",
    description: "",
    shortDescription: "",
    category: "ai-tools",
    logoURL: "",
    tags: "",
  });
  const [logoFile, setLogoFile] = useState<File | null>(null);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/login");
    }
  }, [user, authLoading, router]);

  if (authLoading || !user) {
    return null; 
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      // Create a slug from the name
      const slug = formData.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "");
      let logoURL = formData.logoURL;

      // If a file is selected, upload to Firebase Storage
      if (logoFile) {
        const { getStorage, ref, uploadBytes, getDownloadURL } = await import("firebase/storage");
        const storage = getStorage();
        const fileRef = ref(storage, `product-logos/${slug}-${Date.now()}`);
        await uploadBytes(fileRef, logoFile);
        logoURL = await getDownloadURL(fileRef);
      }

      // Prepare tags as array (split by comma, trim, filter empty, max 10)
      const tagsArr = formData.tags
        .split(",")
        .map((t) => t.trim())
        .filter((t) => t)
        .slice(0, 10);

      await addDoc(collection(db, "products"), {
        name: formData.name,
        url: formData.url,
        description: formData.description,
        shortDescription: formData.shortDescription,
        category: formData.category,
        logoURL,
        slug,
        userId: user.uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        status: "submitted",
        upvotes: 0,
        views: 0,
        featured: false,
        tags: tagsArr
      });
      router.push("/dashboard");
    } catch (error) {
      console.error("Error adding document: ", error);
      alert("Error submitting product. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const handleLogoFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setLogoFile(e.target.files[0]);
    }
  };

  return (
    <div className="min-h-screen bg-black pt-24 px-4 pb-12">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-white">Submit New Product</h1>
        <form onSubmit={handleSubmit} className="space-y-6 bg-zinc-900/50 p-8 rounded-2xl border border-white/5 backdrop-blur-sm">
          
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-2">Product Name</label>
            <input
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              className="w-full bg-black/50 border border-white/10 rounded-xl p-4 text-white placeholder-zinc-600 focus:border-white/30 focus:ring-0 focus:outline-none transition-colors"
              placeholder="e.g. Super AI Tool"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-2">Website URL</label>
            <input
              type="url"
              name="url"
              required
              value={formData.url}
              onChange={handleChange}
              className="w-full bg-black/50 border border-white/10 rounded-xl p-4 text-white placeholder-zinc-600 focus:border-white/30 focus:ring-0 focus:outline-none transition-colors"
              placeholder="https://..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-2">Short Description</label>
            <input
              type="text"
              name="shortDescription"
              required
              minLength={20}
              maxLength={200}
              value={formData.shortDescription}
              onChange={handleChange}
              className="w-full bg-black/50 border border-white/10 rounded-xl p-4 text-white placeholder-zinc-600 focus:border-white/30 focus:ring-0 focus:outline-none transition-colors"
              placeholder="A short summary (20-200 chars)"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-2">Description</label>
            <textarea
              name="description"
              required
              minLength={50}
              maxLength={5000}
              rows={4}
              value={formData.description}
              onChange={handleChange}
              className="w-full bg-black/50 border border-white/10 rounded-xl p-4 text-white placeholder-zinc-600 focus:border-white/30 focus:ring-0 focus:outline-none transition-colors resize-none"
              placeholder="Describe your product... (50-5000 chars)"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-2">Tags (comma separated, 1-10)</label>
            <input
              type="text"
              name="tags"
              required
              value={formData.tags}
              onChange={handleChange}
              className="w-full bg-black/50 border border-white/10 rounded-xl p-4 text-white placeholder-zinc-600 focus:border-white/30 focus:ring-0 focus:outline-none transition-colors"
              placeholder="e.g. ai, productivity, writing"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-2">Category</label>
            <div className="relative">
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full bg-black/50 border border-white/10 rounded-xl p-4 text-white appearance-none focus:border-white/30 focus:ring-0 focus:outline-none transition-colors"
              >
                <option value="ai-tools">AI Tools</option>
                <option value="saas">SaaS</option>
                <option value="developer-tools">Developer Tools</option>
                <option value="design">Design</option>
                <option value="marketing">Marketing</option>
                <option value="productivity">Productivity</option>
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-zinc-500">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-2">Logo</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleLogoFile}
              className="w-full bg-black/50 border border-white/10 rounded-xl p-4 text-white focus:border-white/30 focus:ring-0 focus:outline-none transition-colors"
            />
            {logoFile && (
              <div className="mt-2">
                <img src={URL.createObjectURL(logoFile)} alt="Preview" className="h-16 rounded-lg border border-white/10" />
              </div>
            )}
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-white text-black py-4 rounded-xl font-bold hover:bg-zinc-200 transition-all transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {submitting ? "Submitting..." : "Submit Product"}
          </button>
        </form>
      </div>
    </div>
  );
}
