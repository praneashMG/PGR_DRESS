import React, { useState, useMemo } from 'react';
import { Star, ShoppingCart, Filter, Heart, Eye, Calendar, Gift, Zap, Clock, TrendingUp } from 'lucide-react';
import { useProducts } from '../contexts/ProductContext';
import { useCart } from '../contexts/CartContext';
import { useWishlist } from '../contexts/WishlistContext';
import ProductDetailModal from '../components/ProductDetailModal';

const OffersPage: React.FC = () => {
  const { products, getEffectivePrice } = useProducts();
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [activeFilter, setActiveFilter] = useState('all');

  // Get products with offers/discounts
  const offerProducts = useMemo(() => {
    return products.filter(product => 
      product.discount || 
      product.offerPrice || 
      product.price !== getEffectivePrice(product)
    );
  }, [products, getEffectivePrice]);

  // Get flash sale products (expiring soon items)
  const flashSaleProducts = useMemo(() => {
    return products.filter(product => {
      if (!product.expiryDate) return false;
      const expiry = new Date(product.expiryDate);
      const today = new Date();
      const diffTime = expiry.getTime() - today.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return diffDays <= 7 && diffDays > 0;
    });
  }, [products]);

  // Get clearance items (low stock)
  const clearanceProducts = useMemo(() => {
    return products.filter(product => product.stock > 0 && product.stock <= 5);
  }, [products]);

  // Get seasonal offers (high-rated items)
  const seasonalOffers = useMemo(() => {
    return products.filter(product => product.rating >= 4.5).slice(0, 8);
  }, [products]);

  const filteredProducts = useMemo(() => {
    switch (activeFilter) {
      case 'discounts':
        return offerProducts;
      case 'flash':
        return flashSaleProducts;
      case 'clearance':
        return clearanceProducts;
      case 'seasonal':
        return seasonalOffers;
      default:
        return [...offerProducts, ...flashSaleProducts, ...clearanceProducts];
    }
  }, [activeFilter, offerProducts, flashSaleProducts, clearanceProducts, seasonalOffers]);

  const handleAddToCart = (product: any) => {
    addToCart(product);
  };

  const handleWishlistToggle = (product: any) => {
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  const handleViewDetails = (product: any) => {
    setSelectedProduct(product);
  };

  const getSavingsAmount = (product: any) => {
    return product.price - getEffectivePrice(product);
  };

  const getSavingsPercentage = (product: any) => {
    return Math.round(((product.price - getEffectivePrice(product)) / product.price) * 100);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent mb-6">
            🔥 Special Offers & Deals 🔥
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Don't miss out on these amazing deals! Limited time offers with incredible savings.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {[
            { key: 'all', label: 'All Offers', icon: <Gift className="w-4 h-4" /> },
            { key: 'discounts', label: 'Discounted Items', icon: <TrendingUp className="w-4 h-4" /> },
            { key: 'flash', label: 'Flash Sale', icon: <Zap className="w-4 h-4" /> },
            { key: 'clearance', label: 'Clearance', icon: <Clock className="w-4 h-4" /> },
            { key: 'seasonal', label: 'Seasonal Offers', icon: <Star className="w-4 h-4" /> }
          ].map((filter) => (
            <button
              key={filter.key}
              onClick={() => setActiveFilter(filter.key)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 ${
                activeFilter === filter.key
                  ? 'bg-gradient-to-r from-red-600 to-orange-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200 shadow-md hover:shadow-lg'
              }`}
            >
              {filter.icon}
              <span>{filter.label}</span>
            </button>
          ))}
        </div>

        {/* Offer Categories */}
        <div className="space-y-16">
          {/* Flash Sale Section */}
          {(activeFilter === 'all' || activeFilter === 'flash') && flashSaleProducts.length > 0 && (
            <section>
              <div className="bg-gradient-to-r from-red-600 to-pink-600 text-white rounded-2xl p-8 mb-8">
                <div className="text-center">
                  <div className="flex items-center justify-center space-x-4 mb-4">
                    <Zap className="w-10 h-10 text-yellow-300 animate-pulse" />
                    <h2 className="text-3xl font-bold">⚡ FLASH SALE ⚡</h2>
                    <Zap className="w-10 h-10 text-yellow-300 animate-pulse" />
                  </div>
                  <p className="text-xl">Limited time offers - Grab them before they expire!</p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {flashSaleProducts.map((product) => (
                  <div key={product.id} className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group transform hover:-translate-y-2 border-2 border-red-200">
                    <div className="relative">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3">
                        <span className="bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold animate-pulse">
                          FLASH SALE
                        </span>
                      </div>
                      <div className="absolute top-3 right-3 flex space-x-2">
                        <button
                          onClick={() => handleWishlistToggle(product)}
                          className="bg-white/90 backdrop-blur-sm p-2 rounded-full hover:bg-white transition-colors shadow-lg"
                        >
                          <Heart className={`w-4 h-4 ${isInWishlist(product.id) ? 'text-red-500 fill-current' : 'text-gray-600'}`} />
                        </button>
                        <button
                          onClick={() => handleViewDetails(product)}
                          className="bg-white/90 backdrop-blur-sm p-2 rounded-full hover:bg-white transition-colors shadow-lg"
                        >
                          <Eye className="w-4 h-4 text-gray-600 hover:text-blue-500" />
                        </button>
                      </div>
                      {product.expiryDate && (
                        <div className="absolute bottom-3 left-3 right-3">
                          <div className="bg-yellow-500 text-black px-2 py-1 rounded text-xs font-bold text-center">
                            <Calendar className="w-3 h-3 inline mr-1" />
                            Expires: {new Date(product.expiryDate).toLocaleDateString()}
                          </div>
                        </div>
                      )}
                    </div>
                    <div className="p-6">
                      <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">{product.name}</h3>
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-2">
                          <span className="text-2xl font-bold text-red-600">${getEffectivePrice(product).toFixed(2)}</span>
                          <span className="text-sm text-gray-500 line-through">${product.price.toFixed(2)}</span>
                        </div>
                        <span className="bg-red-100 text-red-800 px-2 py-1 rounded-full text-xs font-bold">
                          Save ${getSavingsAmount(product).toFixed(2)}
                        </span>
                      </div>
                      <button
                        onClick={() => handleAddToCart(product)}
                        disabled={product.stock === 0}
                        className="w-full bg-gradient-to-r from-red-600 to-pink-600 text-white py-3 rounded-xl font-semibold hover:from-red-700 hover:to-pink-700 disabled:from-gray-300 disabled:to-gray-400 transition-all duration-300 transform hover:scale-105"
                      >
                        <ShoppingCart className="w-4 h-4 inline mr-2" />
                        {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Discounted Items */}
          {(activeFilter === 'all' || activeFilter === 'discounts') && offerProducts.length > 0 && (
            <section>
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-4 flex items-center justify-center">
                  <TrendingUp className="w-8 h-8 mr-3 text-green-600" />
                  Discounted Items
                </h2>
                <p className="text-xl text-gray-600">Amazing discounts on quality products</p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {offerProducts.map((product) => (
                  <div key={product.id} className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group transform hover:-translate-y-2">
                    <div className="relative">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3">
                        <span className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                          {getSavingsPercentage(product)}% OFF
                        </span>
                      </div>
                      <div className="absolute top-3 right-3 flex space-x-2">
                        <button
                          onClick={() => handleWishlistToggle(product)}
                          className="bg-white/90 backdrop-blur-sm p-2 rounded-full hover:bg-white transition-colors shadow-lg"
                        >
                          <Heart className={`w-4 h-4 ${isInWishlist(product.id) ? 'text-red-500 fill-current' : 'text-gray-600'}`} />
                        </button>
                        <button
                          onClick={() => handleViewDetails(product)}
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
                          <span className="text-2xl font-bold text-green-600">${getEffectivePrice(product).toFixed(2)}</span>
                          <span className="text-sm text-gray-500 line-through">${product.price.toFixed(2)}</span>
                        </div>
                        <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-bold">
                          Save ${getSavingsAmount(product).toFixed(2)}
                        </span>
                      </div>
                      <button
                        onClick={() => handleAddToCart(product)}
                        disabled={product.stock === 0}
                        className="w-full bg-gradient-to-r from-green-600 to-teal-600 text-white py-3 rounded-xl font-semibold hover:from-green-700 hover:to-teal-700 disabled:from-gray-300 disabled:to-gray-400 transition-all duration-300 transform hover:scale-105"
                      >
                        <ShoppingCart className="w-4 h-4 inline mr-2" />
                        {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Clearance Items */}
          {(activeFilter === 'all' || activeFilter === 'clearance') && clearanceProducts.length > 0 && (
            <section>
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-4 flex items-center justify-center">
                  <Clock className="w-8 h-8 mr-3 text-orange-600" />
                  Clearance Sale
                </h2>
                <p className="text-xl text-gray-600">Last chance to grab these items at great prices!</p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {clearanceProducts.map((product) => (
                  <div key={product.id} className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group transform hover:-translate-y-2 border-2 border-orange-200">
                    <div className="relative">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3">
                        <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                          CLEARANCE
                        </span>
                      </div>
                      <div className="absolute top-3 right-3 flex space-x-2">
                        <button
                          onClick={() => handleWishlistToggle(product)}
                          className="bg-white/90 backdrop-blur-sm p-2 rounded-full hover:bg-white transition-colors shadow-lg"
                        >
                          <Heart className={`w-4 h-4 ${isInWishlist(product.id) ? 'text-red-500 fill-current' : 'text-gray-600'}`} />
                        </button>
                        <button
                          onClick={() => handleViewDetails(product)}
                          className="bg-white/90 backdrop-blur-sm p-2 rounded-full hover:bg-white transition-colors shadow-lg"
                        >
                          <Eye className="w-4 h-4 text-gray-600 hover:text-blue-500" />
                        </button>
                      </div>
                      <div className="absolute bottom-3 left-3 right-3">
                        <div className="bg-red-500 text-white px-2 py-1 rounded text-xs font-bold text-center">
                          Only {product.stock} left!
                        </div>
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">{product.name}</h3>
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-2">
                          <span className="text-2xl font-bold text-orange-600">${getEffectivePrice(product).toFixed(2)}</span>
                        </div>
                        <span className="bg-red-100 text-red-800 px-2 py-1 rounded-full text-xs font-bold">
                          {product.stock} left
                        </span>
                      </div>
                      <button
                        onClick={() => handleAddToCart(product)}
                        disabled={product.stock === 0}
                        className="w-full bg-gradient-to-r from-orange-600 to-red-600 text-white py-3 rounded-xl font-semibold hover:from-orange-700 hover:to-red-700 disabled:from-gray-300 disabled:to-gray-400 transition-all duration-300 transform hover:scale-105"
                      >
                        <ShoppingCart className="w-4 h-4 inline mr-2" />
                        {product.stock === 0 ? 'Out of Stock' : 'Grab Now!'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Seasonal Offers */}
          {(activeFilter === 'all' || activeFilter === 'seasonal') && seasonalOffers.length > 0 && (
            <section>
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-4 flex items-center justify-center">
                  <Star className="w-8 h-8 mr-3 text-purple-600" />
                  Seasonal Offers
                </h2>
                <p className="text-xl text-gray-600">Premium products at special seasonal prices</p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {seasonalOffers.map((product) => (
                  <div key={product.id} className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group transform hover:-translate-y-2">
                    <div className="relative">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3">
                        <span className="bg-purple-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                          SEASONAL
                        </span>
                      </div>
                      <div className="absolute top-3 right-3 flex space-x-2">
                        <button
                          onClick={() => handleWishlistToggle(product)}
                          className="bg-white/90 backdrop-blur-sm p-2 rounded-full hover:bg-white transition-colors shadow-lg"
                        >
                          <Heart className={`w-4 h-4 ${isInWishlist(product.id) ? 'text-red-500 fill-current' : 'text-gray-600'}`} />
                        </button>
                        <button
                          onClick={() => handleViewDetails(product)}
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
                          <span className="text-2xl font-bold text-purple-600">${getEffectivePrice(product).toFixed(2)}</span>
                          {(product.discount || product.offerPrice) && product.price !== getEffectivePrice(product) && (
                            <span className="text-sm text-gray-500 line-through">${product.price.toFixed(2)}</span>
                          )}
                        </div>
                        <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded-full text-xs font-bold">
                          ⭐ {product.rating}
                        </span>
                      </div>
                      <button
                        onClick={() => handleAddToCart(product)}
                        disabled={product.stock === 0}
                        className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-xl font-semibold hover:from-purple-700 hover:to-pink-700 disabled:from-gray-300 disabled:to-gray-400 transition-all duration-300 transform hover:scale-105"
                      >
                        <ShoppingCart className="w-4 h-4 inline mr-2" />
                        {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* No offers message */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <div className="bg-white rounded-2xl shadow-xl p-12">
              <Gift className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">No offers available</h3>
              <p className="text-gray-600 mb-8">
                Check back later for amazing deals and special offers!
              </p>
            </div>
          </div>
        )}

        {/* Product Detail Modal */}
        {selectedProduct && (
          <ProductDetailModal
            product={selectedProduct}
            onClose={() => setSelectedProduct(null)}
            onAddToCart={handleAddToCart}
            onWishlistToggle={handleWishlistToggle}
            isInWishlist={isInWishlist(selectedProduct.id)}
          />
        )}
      </div>
    </div>
  );
};

export default OffersPage;