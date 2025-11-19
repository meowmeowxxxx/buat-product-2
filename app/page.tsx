import Link from "next/link";

const trendingTools = [
  {
    name: "ChatGPT",
    description: "A conversational AI model that can answer questions, write content, and assist with coding tasks.",
    category: "AI Chat",
    pricing: "Freemium",
    url: "https://chat.openai.com"
  },
  {
    name: "Midjourney",
    description: "An AI art generator that creates unique and high-quality images from text prompts.",
    category: "Art Generation",
    pricing: "Paid",
    url: "https://www.midjourney.com"
  },
  {
    name: "Notion",
    description: "A connected workspace where better, faster work happens. Now with AI features.",
    category: "Productivity",
    pricing: "Freemium",
    url: "https://www.notion.so"
  },
  {
    name: "Canva",
    description: "A graphic design platform that allows users to create social media graphics, presentations, and more.",
    category: "Design",
    pricing: "Freemium",
    url: "https://www.canva.com"
  },
  {
    name: "Grammarly",
    description: "A cloud-based typing assistant that reviews spelling, grammar, punctuation, and clarity.",
    category: "Writing",
    pricing: "Freemium",
    url: "https://www.grammarly.com"
  },
  {
    name: "Runway",
    description: "An applied AI research company building the next generation of creativity tools.",
    category: "Video Editing",
    pricing: "Freemium",
    url: "https://runwayml.com"
  },
  {
    name: "Jasper",
    description: "An AI content platform that helps you create original content 10X faster.",
    category: "Copywriting",
    pricing: "Paid",
    url: "https://www.jasper.ai"
  },
  {
    name: "Stable Diffusion",
    description: "A latent text-to-image diffusion model capable of generating photo-realistic images.",
    category: "Image Gen",
    pricing: "Free",
    url: "https://stability.ai"
  },
  {
    name: "Character.ai",
    description: "A neural language model chatbot service that can generate human-like text responses.",
    category: "Entertainment",
    pricing: "Freemium",
    url: "https://beta.character.ai"
  },
  {
    name: "Perplexity",
    description: "An AI search engine that provides accurate, trusted, and real-time answers to questions.",
    category: "Search",
    pricing: "Freemium",
    url: "https://www.perplexity.ai"
  }
];

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-black text-white pt-16">
      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden py-20">
        
        {/* Background Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-white/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto space-y-8">
          <div className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-zinc-400 backdrop-blur-xl">
            <span className="flex h-2 w-2 rounded-full bg-white mr-2"></span>
            The curated directory for SaaS & Software
          </div>
          
          <h1 className="text-5xl sm:text-7xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white to-white/50">
            Discover software that powers the future.
          </h1>
          
          <p className="text-lg sm:text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            BuatProduct is the premier platform for developers to showcase their SaaS products and software tools to a global audience.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link 
              href="/products" 
              className="bg-white text-black px-8 py-4 rounded-full font-medium hover:bg-gray-200 transition-all transform hover:scale-105"
            >
              Browse Collection
            </Link>
            <Link 
              href="/dashboard/products/new" 
              className="bg-white/10 text-white border border-white/10 px-8 py-4 rounded-full font-medium hover:bg-white/20 transition-all backdrop-blur-sm"
            >
              Submit Product
            </Link>
          </div>
        </div>
      </main>

      {/* Trending Tools Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-white/5">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">Trending Tools</h2>
            <p className="text-zinc-400">The most popular software tools this week.</p>
          </div>
          <Link href="/products" className="text-sm text-white hover:text-zinc-300 transition-colors">
            View all &rarr;
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {trendingTools.map((tool, index) => (
            <a 
              href={tool.url}
              target="_blank"
              rel="noopener noreferrer"
              key={index}
              className="group relative bg-zinc-900/50 border border-white/5 rounded-2xl p-6 hover:border-white/20 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="w-12 h-12 bg-black border border-white/10 rounded-xl flex items-center justify-center text-xl font-bold text-white overflow-hidden">
                  {tool.name.charAt(0)}
                </div>
                <span className="text-xs px-3 py-1 bg-white/5 border border-white/5 rounded-full text-zinc-400 capitalize group-hover:bg-white/10 transition-colors">
                  {tool.pricing}
                </span>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-white transition-colors">
                {tool.name}
              </h3>
              <p className="text-zinc-400 text-sm line-clamp-2 mb-6 leading-relaxed">
                {tool.description}
              </p>
              <div className="flex items-center gap-2 text-xs text-zinc-500 pt-4 border-t border-white/5">
                <span className="px-2 py-1 bg-white/5 rounded-md capitalize">{tool.category}</span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 text-center text-zinc-500 text-sm">
        <p>&copy; {new Date().getFullYear()} BuatProduct. All rights reserved.</p>
      </footer>
    </div>
  );
}
