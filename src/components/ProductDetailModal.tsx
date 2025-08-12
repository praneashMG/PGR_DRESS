import React from 'react';
import { X, Star, ShoppingCart, Heart, Calendar, BarChart, Package, Plus, Minus } from 'lucide-react';
import { useProducts } from '../contexts/ProductContext';

interface ProductDetailModalProps {
  product: any;
  onClose: () => void;
  onAddToCart: (product: any) => void;
  onWishlistToggle: (product: any) => void;
  isInWishlist: boolean;
}

const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart,
  onWishlistToggle,
  isInWishlist
}) => {
  const { getEffectivePrice } = useProducts();
  const [quantity, setQuantity] = React.useState(1);

  const isExpiringSoon = (expiryDate: string) => {
    if (!expiryDate) return false;
    const expiry = new Date(expiryDate);
    const today = new Date();
    const diffTime = expiry.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays <= 30 && diffDays > 0;
  };

  const isExpired = (expiryDate: string) => {
    if (!expiryDate) return false;
    const expiry = new Date(expiryDate);
    const today = new Date();
    return expiry < today;
  };

  const handleQuantityChange = (change: number) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1 && newQuantity <= product.stock) {
      setQuantity(newQuantity);
    }
  };

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      onAddToCart(product);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 bg-white/90 backdrop-blur-sm p-2 rounded-full hover:bg-white transition-colors shadow-lg"
          >
            <X className="w-5 h-5 text-gray-600" />
          </button>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8">
            {/* Product Image */}
            <div className="relative">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-96 object-cover rounded-xl shadow-lg"
              />
              <div className="absolute top-4 left-4 flex flex-col space-y-2">
                <span className="bg-blue-600 text-white px-3 py-1 rounded-lg text-sm font-semibold">
                  {product.category}
                </span>
                {product.discount && (
                  <span className="bg-red-500 text-white px-3 py-1 rounded-lg text-sm font-bold animate-pulse">
                    {product.discount}% OFF
                  </span>
                )}
                {product.expiryDate && isExpiringSoon(product.expiryDate) && (
                  <span className="bg-yellow-500 text-white px-3 py-1 rounded-lg text-sm font-semibold flex items-center">
                    <Calendar className="w-3 h-3 mr-1" />
                    Expiring Soon
                  </span>
                )}
                {product.expiryDate && isExpired(product.expiryDate) && (
                  <span className="bg-red-600 text-white px-3 py-1 rounded-lg text-sm font-bold">
                    Expired
                  </span>
                )}
              </div>
            </div>

            {/* Product Details */}
            <div className="space-y-6">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
                <div className="flex items-center space-x-4 mb-4">
                  <div className="flex items-center">
                    <Star className="w-5 h-5 text-yellow-400 fill-current" />
                    <span className="text-lg text-gray-600 ml-1">{product.rating}</span>
                    <span className="text-sm text-gray-500 ml-1">({product.reviews} reviews)</span>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    product.stock > 10 
                      ? 'bg-green-100 text-green-800' 
                      : product.stock > 0 
                      ? 'bg-yellow-100 text-yellow-800'
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <span className="text-4xl font-bold text-gray-900">
                    ${getEffectivePrice(product).toFixed(2)}
                  </span>
                  {(product.discount || product.offerPrice) && product.price !== getEffectivePrice(product) && (
                    <span className="text-xl text-gray-500 line-through">${product.price.toFixed(2)}</span>
                  )}
                </div>

                <p className="text-gray-600 leading-relaxed text-lg">{product.description}</p>

                {/* Additional Product Info */}
                <div className="space-y-3">
                  {product.expiryDate && (
                    <div className="flex items-center text-gray-600">
                      <Calendar className="w-5 h-5 mr-2" />
                      <span>Expires: {new Date(product.expiryDate).toLocaleDateString()}</span>
                    </div>
                  )}
                  
                  {product.barcode && (
                    <div className="flex items-center text-gray-600">
                      <BarChart className="w-5 h-5 mr-2" />
                      <span>Barcode: {product.barcode}</span>
                    </div>
                  )}

                  <div className="flex items-center text-gray-600">
                    <Package className="w-5 h-5 mr-2" />
                    <span>Category: {product.category}</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="space-y-4 pt-6">
                  {/* Quantity Selector */}
                  <div className="flex items-center space-x-4">
                    <span className="text-sm font-medium text-gray-700">Quantity:</span>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleQuantityChange(-1)}
                        disabled={quantity <= 1}
                        className="p-2 rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-12 text-center font-medium text-lg">{quantity}</span>
                      <button
                        onClick={() => handleQuantityChange(1)}
                        disabled={quantity >= product.stock}
                        className="p-2 rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                    <span className="text-sm text-gray-500">
                      (Max: {product.stock})
                    </span>
                  </div>

                  <div className="flex space-x-4">
                  <button
                    onClick={handleAddToCart}
                    disabled={product.stock === 0 || (product.expiryDate && isExpired(product.expiryDate))}
                    className="flex-1 flex items-center justify-center px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-gray-300 disabled:to-gray-400 text-white rounded-xl font-semibold disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                  >
                    <ShoppingCart className="w-5 h-5 mr-2" />
                    {product.stock === 0 ? 'Out of Stock' : 
                     (product.expiryDate && isExpired(product.expiryDate)) ? 'Expired' : 
                     `Add ${quantity} to Cart`}
                  </button>
                  
                  <button
                    onClick={() => onWishlistToggle(product)}
                    className={`px-6 py-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center ${
                      isInWishlist 
                        ? 'bg-red-500 hover:bg-red-600 text-white' 
                        : 'bg-gray-200 hover:bg-gray-300 text-gray-700'
                    }`}
                  >
                    <Heart className={`w-5 h-5 mr-2 ${isInWishlist ? 'fill-current' : ''}`} />
                    {isInWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}
                  </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailModal;