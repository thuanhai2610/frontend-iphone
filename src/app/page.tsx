"use client";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { ProductList } from "@/components/ProductList";
import { TopCustomers } from "@/components/TopUser";
import { ArrowRight, Phone, Shield, Star, Truck } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import toast from 'react-hot-toast';

export default function Home() {
  const [_loading, setLoading] = useState<boolean>(true);
  const [_error, setError] = useState<string | null>(null);
  const [_token, setToken] = useState<string | null>(null);
  const API_BASE_URL =
    process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:3001";

  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem("token");
      setToken(token);
     
         if(token) {
           try {
        setLoading(true);
        const response = await fetch(`${API_BASE_URL}/user/me`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          throw new Error("Failed to fetch profile");
        }

        const data = await response.json();

        localStorage.setItem("data", JSON.stringify(data));
        localStorage.setItem("username", data.username);
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
      } finally {
        setLoading(false);
      }
         } else {
          toast.error("Please Login!");

         }
    };
 
    fetchProfile();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <section className="bg-gradient-to-r from-blue-600 to-purple-700 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">iPhone Store</h1>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Explore the latest iPhone collection with the most advanced
            technology
          </p>
          <Link
            href="/products"
            className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors inline-flex items-center gap-2"
          >
            Buy now
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 text-center">Customers VIP</h2>
          <TopCustomers />
        </div>
      </section>
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold">New products</h2>
            <Link
              href="/products"
              className="text-blue-600 hover:text-blue-700 flex items-center gap-1"
            >
              View all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <ProductList page={1} limit={4} />
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8">Outstanding product</h2>
          <ProductList page={1} limit={8} />
        </div>
      </section>
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="font-semibold mb-2">Bảo hành chính hãng</h3>
              <p className="text-gray-600">Bảo hành 12 tháng toàn quốc</p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="font-semibold mb-2">Giao hàng miễn phí</h3>
              <p className="text-gray-600">Giao hàng toàn quốc trong 24h</p>
            </div>
            <div className="text-center">
              <div className="bg-yellow-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-yellow-600" />
              </div>
              <h3 className="font-semibold mb-2">Chất lượng đảm bảo</h3>
              <p className="text-gray-600">100% hàng chính hãng Apple</p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="font-semibold mb-2">Hỗ trợ 24/7</h3>
              <p className="text-gray-600">Tư vấn và hỗ trợ mọi lúc</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
