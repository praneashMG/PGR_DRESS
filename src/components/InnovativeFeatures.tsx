import React, { useState, useEffect } from 'react';
import { Sparkles, Zap, TrendingUp, Clock, Gift, Star, ShoppingCart, Eye, Heart } from 'lucide-react';
import { useProducts } from '../contexts/ProductContext';

interface InnovativeFeaturesProps {
  products: any[];
  onAddToCart: (product: any) => void;
  onViewDetails: (product: any) => void;
  onWishlistToggle: (product: any) => void;
  isInWishlist: (productId: string) => boolean;
}

const InnovativeFeatures: React.FC<InnovativeFeaturesProps> = ({
  products,
  onAddToCart,
  onViewDetails,
  onWishlistToggle,
  isInWishlist
}) => {
  const { getEffectivePrice } = useProducts();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [flashSaleTimeLeft, setFlashSaleTimeLeft] = useState(3600); // 1 hour in seconds

  // Flash sale countdown
  useEffect(() => {
    const timer = setInterval(() => {
      setFlashSaleTimeLeft(prev => prev > 0 ? prev - 1 : 3600); // Reset after reaching 0
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Auto-slide for product carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % Math.ceil(products.length / 4));
    }, 5000);
    return () => clearInterval(timer);
  }, [products.length]);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Get flash sale products (random selection with discount)
  const flashSaleProducts = products
    .filter(p => p.stock > 0)
    .sort(() => 0.5 - Math.random())
    .slice(0, 6)
    .map(p => ({ ...p, flashDiscount: 40, offerPrice: p.price * 0.6 }));

  // AI-powered recommendations (simulate based on rating and category diversity)
  const aiRecommendations = products
    .filter(p => p.rating >= 4.5)
    .sort(() => 0.5 - Math.random())
    .slice(0, 4);

  // Personalized deals (simulate based on user behavior)
  const personalizedDeals = products
    .filter(p => p.stock > 10)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 3)
    .map(p => ({ ...p, personalDiscount: 25, offerPrice: p.price * 0.75 }));

  return (
    <div className="space-y-16">
      {/* Flash Sale Section */}
      <section className="bg-gradient-to-r from-red-600 via-pink-600 to-purple-600 text-white py-16 rounded-3xl shadow-2xl overflow-hidden relative">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center space-x-4 mb-6">
              <Zap className="w-12 h-12 text-yellow-300 animate-pulse" />
              <h2 className="text-4xl md:text-6xl font-bold">⚡ FLASH SALE ⚡</h2>
              <Zap className="w-12 h-12 text-yellow-300 animate-pulse" />
            </div>
            <div className="bg-black/30 backdrop-blur-sm rounded-2xl p-6 inline-block">
              <p className="text-2xl mb-4">Ends in:</p>
              <div className="text-5xl font-mono font-bold text-yellow-300">
                {formatTime(flashSaleTimeLeft)}
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {flashSaleProducts.map((product) => (
              <div key={product.id} className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
                <div className="relative mb-4">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-40 object-cover rounded-xl"
                  />
                  <div className="absolute top-2 left-2">
                    <span className="bg-yellow-400 text-black px-3 py-1 rounded-full text-sm font-bold animate-bounce">
                      {product.flashDiscount}% OFF
                    </span>
                  </div>
                </div>
                <h3 className="font-bold text-white mb-2 line-clamp-2">{product.name}</h3>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <span className="text-2xl font-bold text-yellow-300">
                      ${getEffectivePrice(product).toFixed(2)}
                    </span>
                    <span className="text-sm text-white/70 line-through ml-2">${product.price.toFixed(2)}</span>
                  </div>
                  <span className="text-sm bg-red-500 text-white px-2 py-1 rounded-full">
                    Save ${(product.price - getEffectivePrice(product)).toFixed(2)}
                  </span>
                </div>
                <button
                  onClick={() => onAddToCart(product)}
                  className="w-full bg-yellow-400 text-black py-3 rounded-xl font-bold hover:bg-yellow-300 transition-colors transform hover:scale-105"
                >
                  🔥 GRAB NOW 🔥
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Recommendations */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-16 rounded-3xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center space-x-4 mb-6">
              <Sparkles className="w-10 h-10 text-blue-600" />
              <h2 className="text-3xl font-bold text-gray-900">AI-Powered Recommendations</h2>
            </div>
            <p className="text-xl text-gray-600">Curated just for you based on your preferences</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {aiRecommendations.map((product, index) => (
              <div key={product.id} className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden group transform hover:-translate-y-2">
                <div className="relative">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center">
                      <Sparkles className="w-3 h-3 mr-1" />
                      AI Pick #{index + 1}
                    </span>
                  </div>
                  <div className="absolute top-3 right-3 flex space-x-2">
                    <button
                      onClick={() => onWishlistToggle(product)}
                      className="bg-white/90 backdrop-blur-sm p-2 rounded-full hover:bg-white transition-colors shadow-lg"
                    >
                      <Heart className={`w-4 h-4 ${isInWishlist(product.id) ? 'text-red-500 fill-current' : 'text-gray-600'}`} />
                    </button>
                    <button
                      onClick={() => onViewDetails(product)}
                      className="bg-white/90 backdrop-blur-sm p-2 rounded-full hover:bg-white transition-colors shadow-lg"
                    >
                      <Eye className="w-4 h-4 text-gray-600 hover:text-blue-500" />
                    </button>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center mb-2">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.floor(product.rating)
                              ? 'text-yellow-400 fill-current'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-600 ml-2">({product.reviews})</span>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">{product.name}</h3>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl font-bold text-blue-600">${getEffectivePrice(product).toFixed(2)}</span>
                      {(product.discount || product.offerPrice) && product.price !== getEffectivePrice(product) && (
                        <span className="text-sm text-gray-500 line-through">${product.price.toFixed(2)}</span>
                      )}
                    </div>
                    <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full font-medium">
                      {product.rating} ⭐
                    </span>
                  </div>
                  <button
                    onClick={() => onAddToCart(product)}
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Personalized Deals */}
      <section className="bg-gradient-to-r from-green-600 to-teal-600 text-white py-16 rounded-3xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center space-x-4 mb-6">
              <Gift className="w-10 h-10 text-green-200" />
              <h2 className="text-3xl font-bold">Personalized Deals</h2>
            </div>
            <p className="text-xl text-green-100">Exclusive offers tailored to your shopping history</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {personalizedDeals.map((product, index) => (
              <div key={product.id} className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 hover:bg-white/20 transition-all duration-300">
                <div className="text-center mb-6">
                  <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl font-bold">#{index + 1}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-2">Personal Deal</h3>
                  <p className="text-green-200">Just for you!</p>
                </div>
                
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-40 object-cover rounded-xl mb-4"
                />
                
                <h4 className="font-bold text-lg mb-2 line-clamp-2">{product.name}</h4>
                
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <span className="text-2xl font-bold text-green-200">
                      ${getEffectivePrice(product).toFixed(2)}
                    </span>
                    <span className="text-sm text-white/70 line-through ml-2">${product.price.toFixed(2)}</span>
                  </div>
                  <span className="bg-green-400 text-green-900 px-3 py-1 rounded-full text-sm font-bold">
                    {product.personalDiscount}% OFF
                  </span>
                </div>
                
                <button
                  onClick={() => onAddToCart(product)}
                  className="w-full bg-white text-green-600 py-3 rounded-xl font-bold hover:bg-green-50 transition-colors"
                >
                  Claim Deal
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Product Carousel */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Interactive Product Showcase</h2>
            <p className="text-xl text-gray-600">Discover products in an engaging way</p>
          </div>
          
          <div className="relative">
            <div className="overflow-hidden rounded-2xl">
              <div 
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {Array.from({ length: Math.ceil(products.length / 4) }).map((_, slideIndex) => (
                  <div key={slideIndex} className="w-full flex-shrink-0">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 p-6">
                      {products.slice(slideIndex * 4, (slideIndex + 1) * 4).map((product) => (
                        <div key={product.id} className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group">
                          <div className="relative">
                            <img
                              src={product.image}
                              alt={product.name}
                              className="w-full h-40 object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                              <div className="flex space-x-2">
                                <button
                                  onClick={() => onViewDetails(product)}
                                  className="bg-white text-gray-900 p-2 rounded-full hover:bg-gray-100 transition-colors"
                                >
                                  <Eye className="w-4 h-4" />
                                </button>
                                <button
                                  onClick={() => onWishlistToggle(product)}
                                  className="bg-white text-gray-900 p-2 rounded-full hover:bg-gray-100 transition-colors"
                                >
                                  <Heart className={`w-4 h-4 ${isInWishlist(product.id) ? 'text-red-500 fill-current' : ''}`} />
                                </button>
                              </div>
                            </div>
                          </div>
                          <div className="p-4">
                            <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">{product.name}</h3>
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-2">
                                <span className="text-lg font-bold text-blue-600">${getEffectivePrice(product).toFixed(2)}</span>
                                {(product.discount || product.offerPrice) && product.price !== getEffectivePrice(product) && (
                                  <span className="text-sm text-gray-500 line-through">${product.price.toFixed(2)}</span>
                                )}
                              </div>
                              <button
                                onClick={() => onAddToCart(product)}
                                className="bg-blue-600 text-white px-3 py-1 rounded-lg text-sm hover:bg-blue-700 transition-colors"
                              >
                                Add to Cart
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Carousel Indicators */}
            <div className="flex justify-center mt-6 space-x-2">
              {Array.from({ length: Math.ceil(products.length / 4) }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    currentSlide === index ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default InnovativeFeatures;