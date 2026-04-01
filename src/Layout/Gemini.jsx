import React from "react";
import { Search, ShoppingBag, Heart, ArrowUpRight } from "lucide-react";
import { FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";

const Gemini = () => {
  return (
    <div className="min-h-screen bg-[#e9efec] p-4 font-sans text-slate-900">
      {/* --- Navbar --- */}
      <nav className="flex items-center justify-between mb-6 px-4">
        <div className="flex items-center gap-8">
          <h1 className="text-2xl font-black italic tracking-tighter">
            EchoSync Media
          </h1>
          <div className="relative group">
            <input
              type="text"
              placeholder="Search products..."
              className="pl-6 pr-12 py-3 w-80 rounded-full bg-white border-none focus:ring-2 focus:ring-black transition-all"
            />
            <div className="absolute right-2 top-1/2 -translate-y-1/2 bg-black p-2 rounded-full">
              <Search size={18} className="text-white" />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button className="p-3 bg-white rounded-full shadow-sm">
            <ShoppingBag size={20} />
          </button>
          <button className="p-3 bg-white rounded-full shadow-sm text-red-500">
            <Heart size={20} fill="currentColor" />
          </button>
          <div className="flex items-center gap-3 bg-white pl-4 pr-2 py-1.5 rounded-full shadow-sm">
            <span className="font-semibold text-sm">Narender dhoni</span>
            <img
              src="https://i.pinimg.com/736x/e6/3f/b6/e63fb633165da349fc7b156c0f4ad7da.jpg"
              alt="profile"
              className="w-8 h-8 rounded-full object-cover"
            />
          </div>
        </div>
      </nav>

      {/* --- Main Bento Grid --- */}
      <div className="grid grid-cols-12 gap-5 max-w-[1400px] mx-auto">
        {/* Large Hero Card (Sequoia) */}
        <div className="col-span-12 lg:col-span-9 bg-white rounded-[40px] p-12 relative overflow-hidden h-[500px]">
          <div className="relative z-10 max-w-md">
            <span className="bg-slate-100 px-4 py-1 rounded-full text-xs font-bold text-slate-500 mb-6 inline-block">
              ⌨️ Music is Classic
            </span>
            <h2 className="text-7xl font-bold leading-none mb-8">
              Sequoia Inspiring Musico.
            </h2>
            <div className="flex gap-4 mb-10">
              <span className="text-4xl font-light text-slate-300">01</span>
              <p className="text-slate-500 text-sm">
                <span className="font-bold text-slate-800">Clear Sounds</span>
                <br />
                Making your dream music come true stay with Sequios Sounds!
              </p>
            </div>
            <button className="bg-[#d4ff3f] hover:bg-[#c3eb36] flex items-center gap-3 px-8 py-4 rounded-full font-bold transition-transform active:scale-95">
              View All Products{" "}
              <ArrowUpRight
                size={20}
                className="bg-black text-white rounded-full p-1"
              />
            </button>
          </div>

          {/* Featured Image */}
          <img
            src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1000&auto=format&fit=crop"
            alt="Headphones"
            className="absolute right-0 bottom-0 w-[55%] h-full object-contain pointer-events-none drop-shadow-2xl translate-x-10"
          />

          {/* Social Links */}
          <div className="absolute bottom-10 left-12 flex gap-4">
            <span className="text-xs font-bold text-slate-400 mr-2">
              Follow us on:
            </span>
            <FaTwitter
              size={16}
              className="text-slate-400 cursor-pointer hover:text-blue-400"
            />
            <FaInstagram
              size={16}
              className="text-slate-400 cursor-pointer hover:text-pink-500"
            />
            <FaLinkedin
              size={16}
              className="text-slate-400 cursor-pointer hover:text-blue-600"
            />
          </div>
        </div>

        {/* Right Column Stack */}
        <div className="col-span-12 lg:col-span-3 flex flex-col gap-5">
          {/* Popular Colors */}
          <div className="bg-white rounded-[35px] p-6 h-1/3">
            <h3 className="font-bold mb-4">Popular Colors</h3>
            <div className="flex gap-3">
              {["#4d76df", "#ff9f43", "#2ecc71", "#e74c3c", "#29e6e0"].map(
                (color) => (
                  <div
                    key={color}
                    className="w-8 h-8 rounded-full cursor-pointer shadow-inner hover:scale-110 transition-transform"
                    style={{ backgroundColor: color }}
                  />
                ),
              )}
            </div>
          </div>
          {/* X-Bud Card */}
          <div className="bg-white rounded-[35px] p-6 flex-1 relative overflow-hidden group">
            <div className="relative z-10">
              <h3 className="font-bold text-lg leading-tight w-20">
                New Gen X-Bud
              </h3>
              <div className="mt-8 bg-slate-50 w-10 h-10 rounded-full flex items-center justify-center group-hover:bg-black group-hover:text-white transition-colors cursor-pointer">
                <ArrowUpRight size={20} />
              </div>
            </div>
            <img
              src="https://images.unsplash.com/photo-1590658268037-6bf12165a8df?q=80&w=500&auto=format&fit=crop"
              className="absolute -right-4 bottom-0 w-40"
              alt="earbuds"
            />
          </div>
        </div>

        {/* Bottom Row */}
        <div className="col-span-12 lg:col-span-3 bg-white rounded-[35px] p-6 h-60 relative">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="font-bold">More Products</h3>
              <p className="text-xs text-slate-400">460 plus items.</p>
            </div>
            <Heart size={18} className="text-red-500" fill="currentColor" />
          </div>
          <div className="flex gap-2 mt-4">
            <div className="w-16 h-16 bg-slate-100 rounded-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=200"
                className="object-cover h-full"
              />
            </div>
            <div className="w-16 h-16 bg-slate-100 rounded-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1583394838336-acd977736f90?q=80&w=200"
                className="object-cover h-full"
              />
            </div>
            <div className="w-16 h-16 bg-slate-100 rounded-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=200"
                className="object-cover h-full"
              />
            </div>
          </div>
        </div>

        {/* Downloads/Reviews Card */}
        <div className="col-span-12 lg:col-span-2 bg-white rounded-[35px] p-6 text-center flex flex-col justify-center gap-3">
          <div className="flex -space-x-2 justify-center mb-2">
            <img
              className="w-8 h-8 rounded-full border-2 border-white"
              src="https://i.pravatar.cc/50?1"
            />
            <img
              className="w-8 h-8 rounded-full border-2 border-white"
              src="https://i.pravatar.cc/50?2"
            />
            <img
              className="w-8 h-8 rounded-full border-2 border-white"
              src="https://i.pravatar.cc/50?3"
            />
          </div>
          <div className="bg-[#4d76df] text-white py-3 rounded-3xl">
            <p className="text-xl font-bold">5m+</p>
            <p className="text-[10px] uppercase tracking-wider opacity-80">
              Downloads
            </p>
          </div>
          <p className="text-sm font-bold">⭐ 4.6 reviews</p>
        </div>

        {/* Release Card */}
        <div className="col-span-12 lg:col-span-4 bg-white rounded-[35px] p-6 relative overflow-hidden group">
          <span className="bg-orange-50 text-orange-500 text-[10px] px-3 py-1 rounded-full font-bold mb-3 inline-block">
            🧡 Popular
          </span>
          <h3 className="font-bold text-2xl w-1/2">
            Listening Has Been Released
          </h3>
          <div className="absolute right-6 top-6 bg-slate-50 w-10 h-10 rounded-full flex items-center justify-center group-hover:bg-black group-hover:text-white transition-colors cursor-pointer">
            <ArrowUpRight size={20} />
          </div>
          <img
            src="https://images.unsplash.com/photo-1546435770-a3e4265029b6?q=80&w=400"
            className="absolute right-0 bottom-0 w-1/2 h-full object-cover"
          />
          <div className="absolute bottom-4 left-6 flex items-center gap-2">
            <div className="w-8 h-8 rounded-full border-2 border-white overflow-hidden bg-slate-200">
              <img src="https://i.pravatar.cc/50?u=4" />
            </div>
            <span className="text-sm font-bold">⭐ 4.7</span>
          </div>
        </div>

        {/* Surface Headphone Card (Bottom Right) */}
        <div className="col-span-12 lg:col-span-3 bg-white rounded-[35px] overflow-hidden relative group">
          <img
            src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=600"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent p-6 flex flex-col justify-end text-white">
            <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md p-2 rounded-full cursor-pointer hover:bg-white/40 transition-colors">
              <ArrowUpRight size={20} className="text-black" />
            </div>
            <h3 className="font-bold text-xl">Light Grey Surface Headphone</h3>
            <p className="text-xs opacity-70">Boosted with bass</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Gemini;
