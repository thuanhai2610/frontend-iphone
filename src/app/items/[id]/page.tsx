"use client";
import React, { useState, useEffect } from "react";
import {
  Star,
  Heart,
  Share2,
  ShoppingCart,
  Truck,
  Shield,
  RotateCcw,
  
} from "lucide-react";
import { useParams } from "next/navigation";
import { useCart } from "@/hooks/useCart";
import Header from "@/components/Header";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";
interface ProductSpecs {
  screen: string;
  chip: string;
  ram: string;
  battery: string;
  camera: string;
  _id: string;
}

interface ProductVariant {
  color: string;
  quantity: number;
  price: number;
  images: string;
  _id: string;
}

interface Product {
  _id: string;
  name: string;
  description: string;
  varian: ProductVariant[];
  storage: string;
  category: string;
  specs: ProductSpecs;
  stock: number;
  createdAt?: string;
  updatedAt?: string;
}

const ProductDetailPage: React.FC = () => {
  const [product, setProduct] = useState<Product | null>(null);
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(
    null
  );
  const [selectedImage, setSelectedImage] = useState<string>("");
  const [quantity, setQuantity] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(true);
  const [error] = useState<string | null>(null);
  const { id } = useParams();
const router = useRouter();
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3001';
  const { addToCart: addToCartAPI, cartLoading } = useCart();

  useEffect(() => {
    const fetchProduct = async () => {
      const token = localStorage.getItem("token");
      try {
        const response = await fetch(
          `${API_BASE_URL}/product/des/${id}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
          }
        );
        const data = await response.json();
        setProduct(data);
        setSelectedVariant(data.varian[0]);
        setSelectedImage(data.varian[0].images);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching product:", error);
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const formatPrice = (price: number): string => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(price);
  };

  const handleVariantChange = (variant: ProductVariant): void => {
    setSelectedVariant(variant);
    setSelectedImage(variant.images);
    setQuantity(1); // Reset quantity when changing variant
  };

  const handleQuantityChange = (delta: number): void => {
    if (!selectedVariant) return;

    const newQuantity = quantity + delta;
    if (newQuantity >= 1 && newQuantity <= selectedVariant.quantity) {
      setQuantity(newQuantity);
    }
  };

  const addToCart = async (): Promise<void> => {
    if (!product || !selectedVariant) return;

    try {
      await addToCartAPI(product._id, selectedVariant.color, quantity);
      toast.success(`Đã thêm ${quantity} sản phẩm vào giỏ hàng!`);
    } catch (error: any) {
      console.error("Error adding to cart:", error);
      toast.error("Có lỗi xảy ra khi thêm vào giỏ hàng!");
    }
  };
  const buyNow = (): void => {
    if (!product || !selectedVariant) return;

    addToCartAPI(product._id, selectedVariant.color, quantity)
      .then(() => {
        toast.success("Đã thêm vào giỏ hàng!");
        router.push("/payment");
      })
      .catch((error) => {
        console.error("Error when buying now:", error);
        toast.error("Không thể mua ngay, vui lòng thử lại!");
      });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-red-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <p className="text-red-500 text-lg mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600"
          >
            Thử lại
          </button>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-gray-500">Không tìm thấy sản phẩm</p>
      </div>
    );
  }

  const originalPrice = selectedVariant ? selectedVariant.price * 1.15 : 0;
  const discountPercent = Math.round(
    ((originalPrice - (selectedVariant?.price || 0)) / originalPrice) * 100
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <Header />

      {/* Breadcrumb */}
      <div className="bg-white py-3 border-b">
        <div className="container mx-auto px-4">
          <nav className="text-sm">
            <a href={`/`} className="text-gray-500 hover:underline">
              Trang chủ
            </a>
            <span className="mx-2 text-gray-400">/</span>
            <a href={`/products`} className="text-gray-500 hover:underline">
              {product.category}
            </a>
            <span className="mx-2 text-gray-400">/</span>
            <span className="text-gray-900 font-medium">{product.name}</span>
          </nav>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Hình ảnh sản phẩm */}
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <div className="mb-4">
              <img
                src={selectedImage}
                alt={product.name}
                className="w-full h-96 object-contain rounded-lg"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src =
                    "https://via.placeholder.com/400x400?text=No+Image";
                }}
              />
            </div>

            {/* Thumbnail images */}
            <div className="flex gap-3 justify-center overflow-x-auto">
              {product.varian.map((variant: ProductVariant) => (
                <button
                  key={variant._id}
                  onClick={() => setSelectedImage(variant.images)}
                  className={`flex-shrink-0 w-20 h-20 rounded-lg border-2 overflow-hidden transition-all ${
                    selectedImage === variant.images
                      ? "border-red-500 shadow-md"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <img
                    src={variant.images}
                    alt={variant.color}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src =
                        "https://via.placeholder.com/80x80?text=No+Image";
                    }}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Thông tin sản phẩm */}
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
              {product.name}
            </h1>
            <p className="text-gray-600 mb-4">{product.description}</p>

            {/* Đánh giá */}
            <div className="flex items-center mb-4">
              <div className="flex text-yellow-400 mr-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <span className="text-sm text-gray-600">(128 đánh giá)</span>
            </div>

            {/* Giá */}
            <div className="mb-6">
              <span className="text-3xl font-bold text-red-500">
                {selectedVariant ? formatPrice(selectedVariant.price) : "N/A"}
              </span>
              {discountPercent > 0 && (
                <>
                  <span className="text-lg text-gray-500 line-through ml-3">
                    {formatPrice(originalPrice)}
                  </span>
                  <span className="bg-red-100 text-red-600 text-sm px-2 py-1 rounded ml-2 font-medium">
                    -{discountPercent}%
                  </span>
                </>
              )}
            </div>

            {/* Màu sắc */}
            <div className="mb-6">
              <h3 className="font-semibold mb-3 text-gray-800">Chọn màu:</h3>
              <div className="flex flex-wrap gap-3">
                {product.varian.map((variant: ProductVariant) => (
                  <button
                    key={variant._id}
                    onClick={() => handleVariantChange(variant)}
                    className={`px-4 py-2 rounded-lg border-2 font-medium transition-all ${
                      selectedVariant?._id === variant._id
                        ? "border-red-500 bg-red-50 text-red-600 shadow-sm"
                        : "border-gray-200 hover:border-gray-300 text-gray-700"
                    } ${
                      variant.quantity === 0
                        ? "opacity-50 cursor-not-allowed"
                        : ""
                    }`}
                    disabled={variant.quantity === 0}
                  >
                    {variant.color}
                    {variant.quantity === 0 && (
                      <span className="block text-xs text-red-500">
                        Hết hàng
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Dung lượng */}
            <div className="mb-6">
              <h3 className="font-semibold mb-3 text-gray-800">Dung lượng:</h3>
              <button className="px-4 py-2 rounded-lg border-2 border-red-500 bg-red-50 text-red-600 font-medium cursor-default">
                {product.storage}
              </button>
            </div>

            {/* Số lượng */}
            <div className="mb-6">
              <h3 className="font-semibold mb-3 text-gray-800">Số lượng:</h3>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => handleQuantityChange(-1)}
                  disabled={quantity <= 1}
                  className="w-10 h-10 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  -
                </button>
                <span className="w-16 text-center font-medium text-lg">
                  {quantity}
                </span>
                <button
                  onClick={() => handleQuantityChange(1)}
                  disabled={
                    !selectedVariant || quantity >= selectedVariant.quantity
                  }
                  className="w-10 h-10 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  +
                </button>
                <span className="text-sm text-gray-500">
                  (Còn {selectedVariant?.quantity || 0} sản phẩm)
                </span>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <button
                onClick={addToCart}
                disabled={
                  !selectedVariant ||
                  selectedVariant.quantity === 0 ||
                  cartLoading === product._id
                }
                className="flex-1 bg-red-500 text-white py-3 px-6 rounded-lg font-semibold hover:bg-red-600 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 transition-colors"
              >
                <ShoppingCart className="w-5 h-5" />
                {cartLoading === product._id
                  ? "ĐANG THÊM..."
                  : "THÊM VÀO GIỎ HÀNG"}
              </button>
              <button
                onClick={buyNow}
                disabled={!selectedVariant || selectedVariant.quantity === 0}
                className="flex-1 bg-blue-500 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                MUA NGAY
              </button>
            </div>

            {/* Action buttons */}
            <div className="flex gap-6 mb-6">
              <button className="flex items-center gap-2 text-gray-600 hover:text-red-500 transition-colors">
                <Heart className="w-5 h-5" />
                <span className="text-sm font-medium">Yêu thích</span>
              </button>
              <button className="flex items-center gap-2 text-gray-600 hover:text-blue-500 transition-colors">
                <Share2 className="w-5 h-5" />
                <span className="text-sm font-medium">Chia sẻ</span>
              </button>
            </div>

            {/* Ưu đãi */}
            <div className="border border-blue-200 rounded-lg p-4 bg-blue-50">
              <h3 className="font-semibold text-blue-700 mb-2">
                🎁 Ưu đãi đặc biệt:
              </h3>
              <ul className="text-sm text-blue-600 space-y-1">
                <li>✅ Miễn phí giao hàng toàn quốc</li>
                <li>✅ Bảo hành 12 tháng chính hãng Apple</li>
                <li>✅ Đổi trả trong 30 ngày đầu</li>
                <li>✅ Hỗ trợ trả góp 0% lãi suất</li>
                <li>✅ Tặng ốp lưng và dán màn hình</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Thông số kỹ thuật */}
        <div className="bg-white rounded-lg p-6 mt-8 shadow-sm">
          <h2 className="text-xl font-bold mb-6 text-gray-800">
            📋 Thông số kỹ thuật
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
            <div className="border-b border-gray-100 pb-3 flex justify-between">
              <span className="font-medium text-gray-700">Màn hình:</span>
              <span className="text-gray-600">{product.specs.screen}</span>
            </div>
            <div className="border-b border-gray-100 pb-3 flex justify-between">
              <span className="font-medium text-gray-700">Chip xử lý:</span>
              <span className="text-gray-600">{product.specs.chip}</span>
            </div>
            <div className="border-b border-gray-100 pb-3 flex justify-between">
              <span className="font-medium text-gray-700">RAM:</span>
              <span className="text-gray-600">{product.specs.ram}</span>
            </div>
            <div className="border-b border-gray-100 pb-3 flex justify-between">
              <span className="font-medium text-gray-700">Dung lượng:</span>
              <span className="text-gray-600">{product.storage}</span>
            </div>
            <div className="border-b border-gray-100 pb-3 flex justify-between">
              <span className="font-medium text-gray-700">Camera:</span>
              <span className="text-gray-600">{product.specs.camera}</span>
            </div>
            <div className="border-b border-gray-100 pb-3 flex justify-between">
              <span className="font-medium text-gray-700">Pin:</span>
              <span className="text-gray-600">{product.specs.battery}</span>
            </div>
          </div>
        </div>

        {/* Chính sách */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <div className="bg-white rounded-lg p-6 text-center shadow-sm hover:shadow-md transition-shadow">
            <Truck className="w-12 h-12 text-green-500 mx-auto mb-3" />
            <h3 className="font-semibold mb-2 text-gray-800">
              Miễn phí giao hàng
            </h3>
            <p className="text-sm text-gray-600">
              Giao hàng miễn phí toàn quốc cho đơn hàng từ 500k
            </p>
          </div>
          <div className="bg-white rounded-lg p-6 text-center shadow-sm hover:shadow-md transition-shadow">
            <Shield className="w-12 h-12 text-blue-500 mx-auto mb-3" />
            <h3 className="font-semibold mb-2 text-gray-800">
              Bảo hành chính hãng
            </h3>
            <p className="text-sm text-gray-600">
              Bảo hành 12 tháng chính hãng Apple Việt Nam
            </p>
          </div>
          <div className="bg-white rounded-lg p-6 text-center shadow-sm hover:shadow-md transition-shadow">
            <RotateCcw className="w-12 h-12 text-orange-500 mx-auto mb-3" />
            <h3 className="font-semibold mb-2 text-gray-800">
              Đổi trả dễ dàng
            </h3>
            <p className="text-sm text-gray-600">
              Đổi trả trong 30 ngày nếu có lỗi từ nhà sản xuất
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
