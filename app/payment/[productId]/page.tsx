"use client";
import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter, useParams } from "next/navigation";
import { db } from "@/lib/firebase";
import { doc, getDoc } from "firebase/firestore";

export default function PaymentPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const params = useParams();
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/login");
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    const fetchProduct = async () => {
      if (!user || !params.productId) return;
      try {
        const docRef = doc(db, "products", params.productId as string);
        const docSnap = await getDoc(docRef);
        
        if (docSnap.exists()) {
          setProduct(docSnap.data());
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
  }, [user, params.productId, router]);

  const handleCheckout = async () => {
    try {
      const response = await fetch(`/api/products/${params.productId}/feature`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ userId: user?.uid }),
      });

      const data = await response.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        alert("Failed to start checkout");
      }
    } catch (error) {
      console.error("Checkout error:", error);
      alert("An error occurred");
    }
  };

  if (authLoading || loading) return <div className="p-8 text-center">Loading...</div>;

  return (
    <div className="max-w-md mx-auto p-8">
      <div className="bg-bg-card p-8 rounded-lg border border-bg-secondary text-center">
        <h1 className="text-2xl font-bold text-text-primary mb-4">Feature {product.name}</h1>
        <p className="text-text-secondary mb-8">
          Boost your product's visibility by featuring it on the homepage for 15 days.
        </p>
        
        <div className="text-4xl font-bold text-text-primary mb-8">
          $19.00
        </div>

        <ul className="text-left text-text-secondary mb-8 space-y-2">
          <li className="flex items-center gap-2">
            <span className="text-accent">✓</span> Homepage Spotlight
          </li>
          <li className="flex items-center gap-2">
            <span className="text-accent">✓</span> Featured Badge
          </li>
          <li className="flex items-center gap-2">
            <span className="text-accent">✓</span> Search Priority
          </li>
        </ul>

        <button
          onClick={handleCheckout}
          className="w-full bg-accent text-white py-3 rounded-lg font-medium hover:opacity-90 transition-opacity"
        >
          Proceed to Payment
        </button>
      </div>
    </div>
  );
}
