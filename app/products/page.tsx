"use client";
import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import { collection, query, where, getDocs, orderBy, limit } from "firebase/firestore";
import Link from "next/link";

interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  pricingModel: string;
  slug: string;
  logoURL?: string;
  url?: string; // Added to support external links if needed, though we use slug for internal routing
}

const trendingTools = [
  {
    name: "ChatGPT",
    description: "A conversational AI model that can answer questions, write content, and assist with coding tasks.",
    category: "AI Chat",
    pricingModel: "Freemium",
    url: "https://chat.openai.com"
  },
  {
    name: "Midjourney",
    description: "An AI art generator that creates unique and high-quality images from text prompts.",
    category: "Art Generation",
    pricingModel: "Paid",
    url: "https://www.midjourney.com"
  },
  {
    name: "Notion",
    description: "A connected workspace where better, faster work happens. Now with AI features.",
    category: "Productivity",
    pricingModel: "Freemium",
    url: "https://www.notion.so"
  },
  {
    name: "Canva",
    description: "A graphic design platform that allows users to create social media graphics, presentations, and more.",
    category: "Design",
    pricingModel: "Freemium",
    url: "https://www.canva.com"
  },
  {
    name: "Grammarly",
    description: "A cloud-based typing assistant that reviews spelling, grammar, punctuation, and clarity.",
    category: "Writing",
    pricingModel: "Freemium",
    url: "https://www.grammarly.com"
  },
  {
    name: "Runway",
    description: "An applied AI research company building the next generation of creativity tools.",
    category: "Video Editing",
    pricingModel: "Freemium",
    url: "https://runwayml.com"
  },
  {
    name: "Jasper",
    description: "An AI content platform that helps you create original content 10X faster.",
    category: "Copywriting",
    pricingModel: "Paid",
    url: "https://www.jasper.ai"
  },
  {
    name: "Stable Diffusion",
    description: "A latent text-to-image diffusion model capable of generating photo-realistic images.",
    category: "Image Gen",
    pricingModel: "Free",
    url: "https://stability.ai"
  },
  {
    name: "Character.ai",
    description: "A neural language model chatbot service that can generate human-like text responses.",
    category: "Entertainment",
    pricingModel: "Freemium",
    url: "https://beta.character.ai"
  },
  {
    name: "Perplexity",
    description: "An AI search engine that provides accurate, trusted, and real-time answers to questions.",
    category: "Search",
    pricingModel: "Freemium",
    url: "https://www.perplexity.ai"
  }
];

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const q = query(
          collection(db, "products"), 
          where("status", "==", "active"),
          orderBy("createdAt", "desc"),
          limit(20)
        );
        const querySnapshot = await getDocs(q);
        const dbProducts = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        })) as Product[];

        // Transform static tools to match Product interface
        const staticProducts: Product[] = trendingTools.map((tool, index) => ({
          id: `static-${index}`,
          name: tool.name,
          description: tool.description,
          category: tool.category,
          pricingModel: tool.pricingModel,
          slug: tool.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
          url: tool.url
        }));

        // Combine DB products with static products
        setProducts([...dbProducts, ...staticProducts]);
      } catch (error) {
        console.error("Error fetching products:", error);
        // Fallback to static products if DB fails
        const staticProducts: Product[] = trendingTools.map((tool, index) => ({
          id: `static-${index}`,
          name: tool.name,
          description: tool.description,
          category: tool.category,
          pricingModel: tool.pricingModel,
          slug: tool.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
          url: tool.url
        }));
        setProducts(staticProducts);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Filtering logic
  let filteredProducts = products;
  if (filter === 'AI Tools') {
    filteredProducts = products.filter(
      p => (p.category?.toLowerCase().includes('ai') || p.category?.toLowerCase().includes('chat') || p.category?.toLowerCase().includes('gen'))
    );
  } else if (filter === 'SaaS') {
    filteredProducts = products.filter(
      p => p.category?.toLowerCase().includes('saas') || p.category?.toLowerCase().includes('productivity') || p.category?.toLowerCase().includes('marketing')
    );
  } else if (filter === 'Dev') {
    filteredProducts = products.filter(
      p => p.category?.toLowerCase().includes('dev') || p.category?.toLowerCase().includes('developer')
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-8 pt-24">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">All Products</h1>
          <p className="text-zinc-400">Explore the latest AI tools and SaaS products.</p>
        </div>
        <div className="flex gap-2">
          {['All', 'AI Tools', 'SaaS', 'Dev'].map((btn) => (
            <button
              key={btn}
              className={`px-4 py-2 rounded-full border border-white/10 text-sm transition-colors ${filter === btn ? 'bg-white text-black font-bold' : 'text-zinc-400 hover:text-white hover:bg-white/5'}`}
              onClick={() => setFilter(btn)}
            >
              {btn}
            </button>
          ))}
        </div>
      </div>
      {loading ? (
        <div className="text-zinc-500 text-center py-20">Loading products...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <Link 
              href={`/product/${product.slug}`} 
              key={product.id}
              className="group relative bg-zinc-900/50 border border-white/5 rounded-2xl p-6 hover:border-white/20 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="w-12 h-12 bg-black border border-white/10 rounded-xl flex items-center justify-center text-xl font-bold text-white overflow-hidden">
                  {product.logoURL ? (
                    <img src={product.logoURL} alt={product.name} className="w-full h-full object-contain" />
                  ) : product.url ? (
                    <img
                      src={`https://www.google.com/s2/favicons?sz=64&domain_url=${encodeURIComponent(product.url)}`}
                      alt={product.name}
                      className="w-full h-full object-contain"
                      onError={(e) => {
                        // fallback to first letter if favicon fails
                        e.currentTarget.style.display = 'none';
                        const parent = e.currentTarget.parentElement;
                        if (parent) parent.innerHTML = `<span style='font-size:1.5rem;'>${product.name.charAt(0)}</span>`;
                      }}
                    />
                  ) : (
                    product.name.charAt(0)
                  )}
                </div>
                <span className="text-xs px-3 py-1 bg-white/5 border border-white/5 rounded-full text-zinc-400 capitalize group-hover:bg-white/10 transition-colors">
                  {product.pricingModel}
                </span>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-white transition-colors">
                {product.name}
              </h3>
              <p className="text-zinc-400 text-sm line-clamp-2 mb-6 leading-relaxed">
                {product.description}
              </p>
              <div className="flex items-center gap-2 text-xs text-zinc-500 pt-4 border-t border-white/5">
                <span className="px-2 py-1 bg-white/5 rounded-md capitalize">{product.category}</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
