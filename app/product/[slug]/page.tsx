"use client";
import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import { collection, query, where, getDocs } from "firebase/firestore";
import { useParams } from "next/navigation";

interface Product {
  id: string;
  name: string;
  description: string;
  url: string;
  category: string;
  pricingModel: string;
  logoURL?: string;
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

export default function ProductDetailPage() {
  const params = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        // First try to find in static tools
        const staticProduct = trendingTools.find(
          t => t.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") === params.slug
        );

        if (staticProduct) {
          setProduct({
            id: `static-${staticProduct.name}`,
            ...staticProduct
          } as Product);
          setLoading(false);
          return;
        }

        // If not found in static, check Firestore
        const q = query(collection(db, "products"), where("slug", "==", params.slug));
        const querySnapshot = await getDocs(q);
        if (!querySnapshot.empty) {
          const doc = querySnapshot.docs[0];
          setProduct({ id: doc.id, ...doc.data() } as Product);
        }
      } catch (error) {
        console.error("Error fetching product:", error);
      } finally {
        setLoading(false);
      }
    };

    if (params.slug) {
      fetchProduct();
    }
  }, [params.slug]);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <div className="animate-pulse text-zinc-500">Loading product details...</div>
    </div>
  );
  
  if (!product) return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <div className="text-zinc-500">Product not found</div>
    </div>
  );

  return (
    <div className="min-h-screen bg-black pt-24 pb-12 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <div className="bg-zinc-900/50 rounded-2xl border border-white/5 p-8 backdrop-blur-sm">
          <div className="flex flex-col md:flex-row items-start gap-8 mb-8">
            <div className="w-24 h-24 bg-black border border-white/10 rounded-2xl flex items-center justify-center text-4xl font-bold text-white shrink-0 overflow-hidden">
              {product.logoURL ? (
                <img src={product.logoURL} alt={product.name} className="w-full h-full object-contain" />
              ) : product.url ? (
                <img
                  src={`https://www.google.com/s2/favicons?sz=128&domain_url=${encodeURIComponent(product.url)}`}
                  alt={product.name}
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    const parent = e.currentTarget.parentElement;
                    if (parent) parent.innerHTML = `<span style='font-size:2.5rem;'>${product.name.charAt(0)}</span>`;
                  }}
                />
              ) : (
                product.name.charAt(0)
              )}
            </div>
            
            <div className="flex-1 space-y-4">
              <div>
                <h1 className="text-4xl font-bold text-white mb-2">{product.name}</h1>
                <div className="flex flex-wrap gap-3">
                  <span className="px-3 py-1 bg-white/5 border border-white/5 rounded-full text-sm text-zinc-400 capitalize">
                    {product.category}
                  </span>
                  <span className="px-3 py-1 bg-white/5 border border-white/5 rounded-full text-sm text-zinc-400 capitalize">
                    {product.pricingModel}
                  </span>
                </div>
              </div>
            </div>

            <div className="w-full md:w-auto pt-2">
              <a 
                href={product.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-white text-black px-8 py-4 rounded-full font-bold hover:bg-zinc-200 transition-all transform hover:scale-105 block text-center w-full md:w-auto shadow-lg shadow-white/5"
              >
                Visit Website
              </a>
            </div>
          </div>

          <div className="h-px bg-white/5 my-8" />

          <div className="prose prose-invert max-w-none">
            <h3 className="text-xl font-semibold text-white mb-4">About this tool</h3>
            <p className="text-zinc-400 whitespace-pre-wrap leading-relaxed text-lg">
              {product.description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}