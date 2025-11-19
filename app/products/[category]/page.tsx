"use client";
import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import { collection, query, where, getDocs } from "firebase/firestore";
import Link from "next/link";
import { useParams } from "next/navigation";

interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  pricingModel: string;
  slug: string;
  logoURL?: string;
}

export default function CategoryPage() {
  const params = useParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const category = params.category as string;

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const q = query(
          collection(db, "products"), 
          where("category", "==", category),
          where("status", "==", "active")
        );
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

    if (category) {
      fetchProducts();
    }
  }, [category]);

  return (
    <div className="max-w-7xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-8 text-text-primary capitalize">
        {category.replace(/-/g, " ")} Products
      </h1>
      
      {loading ? (
        <div className="text-text-secondary">Loading products...</div>
      ) : products.length === 0 ? (
        <div className="text-center py-12 bg-bg-card rounded-lg border border-bg-secondary">
          <p className="text-text-secondary">No products found in this category.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <Link 
              href={`/product/${product.slug}`} 
              key={product.id}
              className="bg-bg-card p-6 rounded-lg border border-bg-secondary hover:border-accent transition-colors group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-bg-secondary rounded-lg flex items-center justify-center text-xl font-bold text-text-primary">
                  {product.logoURL ? (
                    <img src={product.logoURL} alt={product.name} className="w-full h-full object-cover rounded-lg" />
                  ) : (
                    product.name.charAt(0)
                  )}
                </div>
                <span className="text-xs px-2 py-1 bg-bg-secondary rounded-full text-text-secondary capitalize">
                  {product.pricingModel}
                </span>
              </div>
              <h3 className="text-xl font-semibold text-text-primary mb-2 group-hover:text-accent transition-colors">
                {product.name}
              </h3>
              <p className="text-text-secondary text-sm line-clamp-3 mb-4">
                {product.description}
              </p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}