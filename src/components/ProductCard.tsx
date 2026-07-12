import React from 'react';
import { Product } from '../types';
import { useApp } from '../context/AppContext';
import { Heart, Star, ShoppingCart, ArrowRight } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onNavigate: (view: 'home' | 'shop' | 'cart' | 'wishlist' | 'account' | 'admin' | 'checkout' | 'privacy' | 'terms') => void;
  onSelectProduct: (productId: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onNavigate, onSelectProduct }) => {
  const { wishlist, toggleWishlist, addToCart } = useApp();
  
  const isWishlisted = wishlist.includes(product.id);
  const discountPercent = product.discountPrice 
    ? Math.round(((product.price - product.discountPrice) / product.price) * 100) 
    : 0;

  const handleProductClick = () => {
    onSelectProduct(product.id);
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, 1, product.sizes[0] || 'M', product.colors[0] || 'ব্ল্যাক');
  };

  const handleBuyNow = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, 1, product.sizes[0] || 'M', product.colors[0] || 'ব্ল্যাক');
    onNavigate('checkout');
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  // Helper to format currency
  const formatPrice = (amount: number) => {
    return amount.toLocaleString('bn-BD') + '৳';
  };

  return (
    <div 
      onClick={handleProductClick}
      className="group bg-zinc-900/60 backdrop-blur-md rounded-2xl overflow-hidden border border-yellow-500/10 hover:border-yellow-500/40 transition-all duration-300 flex flex-col justify-between h-full hover:shadow-yellow-500/5 hover:shadow-xl cursor-pointer"
      id={`prod-card-${product.id}`}
    >
      
      {/* Product Image Stage */}
      <div className="relative aspect-[4/5] bg-neutral-950 overflow-hidden shrink-0">
        <img
          src={product.images[0]}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
        />

        {/* Dark overlay on hover */}
        <div className="absolute inset-0 bg-black/10 group-hover:bg-black/30 transition-colors duration-300" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {discountPercent > 0 && (
            <span className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-black text-[10px] font-black uppercase px-2 py-1 rounded-md tracking-wider shadow-lg">
              {discountPercent}% ছাড়
            </span>
          )}
          {product.isExclusive && (
            <span className="bg-black/80 text-yellow-400 text-[9px] font-bold tracking-widest uppercase px-2 py-0.5 rounded-md border border-yellow-500/20 shadow-md">
              এক্সক্লুসিভ
            </span>
          )}
        </div>

        {/* Top Right Wishlist Button */}
        <button
          onClick={handleToggleWishlist}
          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all duration-300 border ${
            isWishlisted 
              ? 'bg-yellow-500 text-black border-yellow-400 scale-110' 
              : 'bg-black/60 text-gray-300 border-white/10 hover:text-yellow-400 hover:scale-105'
          }`}
          title="পছন্দের তালিকায় রাখুন"
        >
          <Heart className="h-4 w-4" fill={isWishlisted ? 'currentColor' : 'none'} />
        </button>

        {/* Stock Status Badge */}
        <div className="absolute bottom-3 left-3">
          {product.stock === 0 ? (
            <span className="bg-red-600/90 text-white text-[9px] font-medium px-2 py-0.5 rounded-md shadow">
              স্টক শেষ
            </span>
          ) : product.stock <= 5 ? (
            <span className="bg-amber-600/90 text-white text-[9px] font-medium px-2 py-0.5 rounded-md shadow animate-pulse">
              স্টক সীমিত ({product.stock})
            </span>
          ) : (
            <span className="bg-green-700/80 text-white text-[9px] font-medium px-2 py-0.5 rounded-md shadow">
              স্টক আছে
            </span>
          )}
        </div>

        {/* Category Label bottom right */}
        <div className="absolute bottom-3 right-3 bg-black/70 text-[9px] text-gray-300 px-2 py-0.5 rounded border border-zinc-800">
          {product.category}
        </div>
      </div>

      {/* Product Content Details */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          {/* Rating */}
          <div className="flex items-center gap-1 mb-1.5">
            <div className="flex text-yellow-500">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star 
                  key={i} 
                  className={`h-3 w-3 ${i < Math.floor(product.rating) ? 'fill-current' : 'text-gray-600'}`} 
                />
              ))}
            </div>
            <span className="text-[10px] text-gray-500 font-medium">({product.rating})</span>
          </div>

          {/* Product Title */}
          <h3 className="text-gray-100 font-semibold text-xs sm:text-sm line-clamp-2 leading-snug group-hover:text-yellow-400 transition-colors mb-2">
            {product.name}
          </h3>
        </div>

        {/* Price Tag and Buy CTA */}
        <div>
          <div className="flex items-baseline gap-2 mb-4">
            {product.discountPrice ? (
              <>
                <span className="text-sm sm:text-base font-bold text-yellow-400">
                  {formatPrice(product.discountPrice)}
                </span>
                <span className="text-xs text-gray-500 line-through">
                  {formatPrice(product.price)}
                </span>
              </>
            ) : (
              <span className="text-sm sm:text-base font-bold text-gray-200">
                {formatPrice(product.price)}
              </span>
            )}
          </div>

          {/* Action CTAs */}
          <div className="grid grid-cols-2 gap-2 mt-auto">
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className={`py-1.5 px-2 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1.5 transition-all border shrink-0 cursor-pointer ${
                product.stock === 0
                  ? 'bg-zinc-800 text-gray-500 border-zinc-800 cursor-not-allowed'
                  : 'bg-zinc-900 hover:bg-yellow-500/10 text-gray-200 border-yellow-500/20 hover:border-yellow-500/60'
              }`}
              title="ব্যাগে যোগ করুন"
            >
              <ShoppingCart className="h-3.5 w-3.5" />
              কার্ট
            </button>
            <button
              onClick={handleBuyNow}
              disabled={product.stock === 0}
              className={`py-1.5 px-2 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1 transition-all shrink-0 cursor-pointer ${
                product.stock === 0
                  ? 'bg-zinc-850 text-gray-600 cursor-not-allowed'
                  : 'bg-gradient-to-r from-yellow-600 to-yellow-400 text-black hover:from-yellow-500 hover:to-yellow-300 shadow-md hover:shadow-yellow-500/10'
              }`}
              title="এখনি অর্ডার করুন"
            >
              কিনুন
              <ArrowRight className="h-3 w-3" />
            </button>
          </div>
        </div>

      </div>

    </div>
  );
};
