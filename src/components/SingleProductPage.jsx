import axios from "axios";
import {
  Star,
  ShoppingCart,
  Heart,
  Truck,
  ShieldCheck,
  RotateCcw,
  ArrowLeft,
  Minus,
  Plus,
  CheckCircle2,
} from "lucide-react";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";

const SingleProductPage = () => {
  const [singleProductData, setSingleProductData] = useState({});
  const [quantity, setQuantity] = useState(1);

  const { id } = useParams();
  const navigate = useNavigate();

  const getSingleProductData = async () => {
    try {
      let res = await axios.get(
        `https://fakestoreapi.com/products/${id}`
      );
      setSingleProductData(res.data);
    } catch (error) {
      console.log("Detail api error", error);
    }
  };

  useEffect(() => {
    getSingleProductData();
  }, [id]);

  return (
    <div className="min-h-screen bg-[#0B0D14] px-4 py-10 text-white sm:px-6 lg:px-10">

      <div className="mx-auto max-w-7xl">

        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="mb-8 flex items-center gap-2 text-sm font-medium text-gray-400 transition hover:text-white"
        >
          <ArrowLeft size={18} />
          Back to products
        </button>

        {/* Main Product Container */}
        <div className="grid gap-8 lg:grid-cols-2">

          {/* Product Image Section */}
          <div className="relative flex min-h-[400px] items-center justify-center overflow-hidden rounded-[30px] border border-white/[0.08] bg-gradient-to-br from-[#20243A] via-[#171B2A] to-[#11131C] p-8 sm:min-h-[600px] sm:p-14">

            {/* Background Glow */}
            <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-500/15 blur-[100px]" />

            {/* Image */}
            <img
              src={singleProductData.image}
              alt={singleProductData.title}
              className="relative z-10 max-h-[430px] w-full object-contain drop-shadow-[0_25px_35px_rgba(0,0,0,0.4)] transition-transform duration-700 hover:scale-105"
            />

            {/* Wishlist */}
            <button className="absolute right-6 top-6 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-gray-400 backdrop-blur-xl transition hover:border-red-400/30 hover:bg-red-500/10 hover:text-red-400">
              <Heart size={20} />
            </button>

            {/* Image Label */}
            <div className="absolute bottom-6 left-6 flex items-center gap-2 rounded-full border border-white/10 bg-black/30 px-4 py-2 backdrop-blur-xl">
              <span className="h-2 w-2 rounded-full bg-green-400" />
              <span className="text-xs font-medium text-gray-300">
                Authentic Product
              </span>
            </div>

          </div>

          {/* Product Information */}
          <div className="flex flex-col justify-center rounded-[30px] border border-white/[0.08] bg-[#11131C] p-6 sm:p-10">

            {/* Category */}
            <span className="mb-5 w-fit rounded-full border border-indigo-400/20 bg-indigo-500/10 px-4 py-2 text-[11px] font-bold uppercase tracking-[2px] text-indigo-300">
              {singleProductData.category}
            </span>

            {/* Title */}
            <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
              {singleProductData.title}
            </h1>

            {/* Rating */}
            <div className="mt-5 flex flex-wrap items-center gap-3">

              <div className="flex items-center gap-1.5 rounded-lg bg-amber-400/10 px-3 py-2">
                <Star
                  size={17}
                  fill="currentColor"
                  className="text-amber-400"
                />

                <span className="text-sm font-bold text-amber-300">
                  {singleProductData.rating?.rate}
                </span>
              </div>

              <span className="text-sm text-gray-500">
                {singleProductData.rating?.count} Customer Reviews
              </span>

            </div>

            {/* Price */}
            <div className="mt-8 border-b border-white/10 pb-8">

              <p className="mb-2 text-xs font-semibold uppercase tracking-[2px] text-gray-500">
                Our Price
              </p>

              <div className="flex items-center gap-3">
                <h2 className="text-4xl font-extrabold tracking-tight text-white">
                  ${singleProductData.price}
                </h2>

                <span className="rounded-lg bg-green-500/10 px-3 py-1.5 text-xs font-semibold text-green-400">
                  Best Price
                </span>
              </div>

              <p className="mt-3 flex items-center gap-2 text-sm font-medium text-green-400">
                <CheckCircle2 size={16} />
                In Stock & Ready to Ship
              </p>

            </div>

            {/* Description */}
            <div className="mt-7">

              <h3 className="mb-3 text-sm font-bold uppercase tracking-[2px] text-gray-300">
                Product Description
              </h3>

              <p className="text-sm leading-7 text-gray-400">
                {singleProductData.description}
              </p>

            </div>

            {/* Quantity & Cart */}
            <div className="mt-8 flex flex-wrap items-center gap-4">

              {/* Quantity Selector */}
              <div className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">

                <button
                  onClick={() =>
                    setQuantity((prev) => Math.max(1, prev - 1))
                  }
                  className="text-gray-400 transition hover:text-white"
                >
                  <Minus size={16} />
                </button>

                <span className="min-w-5 text-center text-sm font-bold text-white">
                  {quantity}
                </span>

                <button
                  onClick={() => setQuantity((prev) => prev + 1)}
                  className="text-gray-400 transition hover:text-white"
                >
                  <Plus size={16} />
                </button>

              </div>

              {/* Add To Cart */}
              <button
                className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-indigo-500 px-6 py-4 text-sm font-bold text-white shadow-lg shadow-indigo-500/20 transition duration-300 hover:bg-indigo-400 hover:shadow-indigo-500/40 active:scale-95"
              >
                <ShoppingCart size={18} />
                Add to Cart
              </button>

            </div>

            {/* Additional Information */}
            <div className="mt-9 grid gap-5 border-t border-white/10 pt-7 sm:grid-cols-3">

              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400">
                  <Truck size={19} />
                </div>

                <div>
                  <p className="text-xs font-bold text-gray-200">
                    Free Delivery
                  </p>
                  <p className="mt-1 text-[10px] text-gray-500">
                    Orders over $50
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400">
                  <RotateCcw size={19} />
                </div>

                <div>
                  <p className="text-xs font-bold text-gray-200">
                    Easy Returns
                  </p>
                  <p className="mt-1 text-[10px] text-gray-500">
                    7 Days Policy
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400">
                  <ShieldCheck size={19} />
                </div>

                <div>
                  <p className="text-xs font-bold text-gray-200">
                    Secure Payment
                  </p>
                  <p className="mt-1 text-[10px] text-gray-500">
                    100% Protected
                  </p>
                </div>
              </div>

            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleProductPage;
