import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Star, TrendingUp, Users, ShoppingCart, Eye, Zap, Gift, Clock, ArrowRight, Package, Heart, Calendar } from 'lucide-react';
import { useProducts } from '../contexts/ProductContext';
import { useCart } from '../contexts/CartContext';
import ProductDetailModal from '../components/ProductDetailModal';
import { useWishlist } from '../contexts/WishlistContext';
import InnovativeFeatures from '../components/InnovativeFeatures';

const HomePage: React.FC = () => {
  const { products, getEffectivePrice, getAllCategories } = useProducts();
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const [selectedProduct, setSelectedProduct] = React.useState<any>(null);
  const [currentTime, setCurrentTime] = React.useState(new Date());
  const [currentBanner, setCurrentBanner] = React.useState(0);

  // Update time every minute for dynamic content
  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  // Auto-rotate banners
  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrentBanner(prev => (prev + 1) % banners.length);
    }, 5000); // Change banner every 5 seconds
    return () => clearInterval(timer);
  }, []);

  // Get featured products (top rated)
  const featuredProducts = products
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 8);

  // Get trending products (high stock and good rating)
  const trendingProducts = products
    .filter(p => p.stock > 20 && p.rating >= 4.5)
    .sort((a, b) => b.stock - a.stock)
    .slice(0, 6);

  // Get new arrivals (recently added - using ID as proxy)
  const newArrivals = products
    .sort((a, b) => parseInt(b.id) - parseInt(a.id))
    .slice(0, 6);

  // Get limited stock items
  const limitedStock = products
    .filter(p => p.stock > 0 && p.stock <= 10)
    .sort((a, b) => a.stock - b.stock)
    .slice(0, 4);

  // Get expiring soon items
  const expiringSoon = products
    .filter(p => {
      if (!p.expiryDate) return false;
      const expiry = new Date(p.expiryDate);
      const today = new Date();
      const diffTime = expiry.getTime() - today.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return diffDays <= 30 && diffDays > 0;
    })
    .slice(0, 4);

  // Get categories with product counts
  const categories = getAllCategories().reduce((acc, category) => {
    acc[category] = products.filter(p => p.category === category).length;
    return acc;
  }, {} as Record<string, number>);

  const categoryList = Object.entries(categories).slice(0, 6);

  // Dynamic banners
  const banners = [
    {
      id: 1,
      title: "Summer Sale Extravaganza",
      subtitle: "Up to 70% off on selected items",
      description: "Beat the heat with our hottest deals of the season",
      image: "https://images.pexels.com/photos/1488463/pexels-photo-1488463.jpeg?auto=compress&cs=tinysrgb&w=1200",
      buttonText: "Shop Summer Sale",
      buttonLink: "/offers",
      gradient: "from-orange-500 to-red-600"
    },
    {
      id: 2,
      title: "New Arrivals Collection",
      subtitle: "Fresh styles, trending now",
      description: "Discover the latest products that everyone's talking about",
      image: "https://images.pexels.com/photos/1464625/pexels-photo-1464625.jpeg?auto=compress&cs=tinysrgb&w=1200",
      buttonText: "Explore New Arrivals",
      buttonLink: "/products",
      gradient: "from-blue-600 to-purple-700"
    },
    {
      id: 3,
      title: "Tech Innovation Hub",
      subtitle: "Latest gadgets & electronics",
      description: "Stay ahead with cutting-edge technology and smart devices",
      image: "https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=1200",
      buttonText: "Shop Electronics",
      buttonLink: "/categories/Electronics",
      gradient: "from-indigo-600 to-blue-800"
    },
    {
      id: 4,
      title: "Home & Garden Paradise",
      subtitle: "Transform your living space",
      description: "Create the perfect home with our curated collection",
      image: "https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=1200",
      buttonText: "Shop Home & Garden",
      buttonLink: "/categories/Home",
      gradient: "from-green-600 to-teal-700"
    }
  ];

  // Dynamic greeting based on time
  const getGreeting = () => {
    const hour = currentTime.getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  // Dynamic deals based on day of week
  const getDailyDeal = () => {
    const dayOfWeek = currentTime.getDay();
    const deals = [
      { day: 'Sunday', category: 'Electronics', discount: 15 },
      { day: 'Monday', category: 'Clothing', discount: 20 },
      { day: 'Tuesday', category: 'Home', discount: 25 },
      { day: 'Wednesday', category: 'Books', discount: 30 },
      { day: 'Thursday', category: 'Beauty', discount: 20 },
      { day: 'Friday', category: 'Sports', discount: 25 },
      { day: 'Saturday', category: 'Food', discount: 15 }
    ];
    return deals[dayOfWeek];
  };

  const dailyDeal = getDailyDeal();
  const dailyDealProducts = products
    .filter(p => p.category === dailyDeal.category)
    .slice(0, 4);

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

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Dynamic Banner Carousel */}
        <div className="relative h-[600px] md:h-[700px]">
          {banners.map((banner, index) => (
            <div
              key={banner.id}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentBanner ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <div className="relative h-full">
                <img
                  src={banner.image}
                  alt={banner.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40"></div>
                <div className={`absolute inset-0 bg-gradient-to-r ${banner.gradient} opacity-80`}></div>
              </div>
            </div>
          ))}
          
          {/* Banner Content */}
          <div className="absolute inset-0 flex items-center justify-center text-white z-10">
            <div className="text-center max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="mb-8">
                <h1 className="text-5xl md:text-7xl font-bold mb-4 animate-fade-in">
                  {banners[currentBanner].title}
                </h1>
                <h2 className="text-2xl md:text-3xl mb-6 text-white/90 animate-slide-up">
                  {banners[currentBanner].subtitle}
                </h2>
                <p className="text-xl md:text-2xl mb-8 text-white/80 max-w-2xl mx-auto animate-fade-in">
                  {banners[currentBanner].description}
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
                <Link
                  to={banners[currentBanner].buttonLink}
                  className="bg-white text-gray-900 hover:bg-gray-100 px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-3xl"
                >
                  {banners[currentBanner].buttonText}
                </Link>
                <Link
                  to="/about"
                  className="border-2 border-white text-white hover:bg-white hover:text-gray-900 px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-105"
                >
                  Learn More
                </Link>
              </div>
              
              <div className="flex flex-wrap justify-center gap-8 mt-12">
                <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full">
                  <ShoppingBag className="w-8 h-8" />
                  <span className="text-lg font-semibold">{products.length}+ Products</span>
                </div>
                <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full">
                  <Users className="w-8 h-8" />
                  <span className="text-lg font-semibold">10k+ Customers</span>
                </div>
                <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full">
                  <Star className="w-8 h-8" />
                  <span className="text-lg font-semibold">4.8 Rating</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Banner Navigation Dots */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3 z-20">
            {banners.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentBanner(index)}
                className={`w-4 h-4 rounded-full transition-all duration-300 ${
                  index === currentBanner 
                    ? 'bg-white scale-125' 
                    : 'bg-white/50 hover:bg-white/75'
                }`}
              />
            ))}
          </div>
          
          {/* Banner Navigation Arrows */}
          <button
            onClick={() => setCurrentBanner(prev => prev === 0 ? banners.length - 1 : prev - 1)}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white p-3 rounded-full transition-all duration-300 z-20"
          >
            <ArrowRight className="w-6 h-6 rotate-180" />
          </button>
          <button
            onClick={() => setCurrentBanner(prev => (prev + 1) % banners.length)}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white p-3 rounded-full transition-all duration-300 z-20"
          >
            <ArrowRight className="w-6 h-6" />
          </button>
        </div>
        
        {/* Welcome Message Overlay */}
        <div className="absolute top-4 left-4 bg-white/10 backdrop-blur-sm text-white px-6 py-3 rounded-full z-20">
          <span className="text-lg font-semibold">{getGreeting()}! Welcome to ShopSmart</span>
        </div>
      </section>
      
      {/* Quick Access Banner */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-700 text-white py-12 -mt-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 max-w-2xl mx-auto text-center">
            <div className="flex items-center justify-center space-x-4 mb-4">
              <Zap className="w-8 h-8 text-yellow-300" />
              <h2 className="text-2xl font-bold">Today's Special Deal</h2>
            </div>
            <p className="text-lg mb-2">{dailyDeal.discount}% OFF on {dailyDeal.category}</p>
            <p className="text-blue-200">Limited time offer - {dailyDeal.day} only!</p>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Shop by Category
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {categoryList.map(([category, count]) => (
              <Link
                to={`/categories/${category}`}
                key={category}
                className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-lg transition-shadow cursor-pointer"
              >
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{category}</h3>
                <p className="text-sm text-gray-600">{count} items</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Daily Deal Section */}
      <section className="py-16 bg-gradient-to-r from-orange-500 to-red-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center space-x-4 mb-4">
              <Zap className="w-10 h-10 text-yellow-300" />
              <h2 className="text-4xl font-bold">Daily Deal - {dailyDeal.day}</h2>
            </div>
            <p className="text-xl text-orange-100">{dailyDeal.discount}% OFF on all {dailyDeal.category} items</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {dailyDealProducts.map((product) => (
              <div key={product.id} className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-all duration-300">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-32 object-cover rounded-lg mb-4"
                />
                <h3 className="font-semibold text-white mb-2 line-clamp-2">{product.name}</h3>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-2xl font-bold text-yellow-300">
                      ${(getEffectivePrice(product) * (1 - dailyDeal.discount / 100)).toFixed(2)}
                    </span>
                    <span className="text-sm text-orange-200 line-through ml-2">${getEffectivePrice(product).toFixed(2)}</span>
                  </div>
                  <button
                    onClick={() => handleAddToCart(product)}
                    className="bg-white text-orange-600 px-4 py-2 rounded-lg font-semibold hover:bg-orange-50 transition-colors"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trending Products */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Trending Now</h2>
              <p className="text-gray-600">Popular products everyone's talking about</p>
            </div>
            <Link to="/products" className="flex items-center text-blue-600 hover:text-blue-700 font-semibold">
              View All <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {trendingProducts.map((product) => (
              <div key={product.id} className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group">
                <div className="relative">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center">
                      <TrendingUp className="w-3 h-3 mr-1" />
                      Trending
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">{product.name}</h3>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl font-bold text-blue-600">${getEffectivePrice(product).toFixed(2)}</span>
                      {(product.discount || product.offerPrice) && product.price !== getEffectivePrice(product) && (
                        <span className="text-sm text-gray-500 line-through">${product.price.toFixed(2)}</span>
                      )}
                    </div>
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Limited Stock Alert */}
      {limitedStock.length > 0 && (
        <section className="py-16 bg-yellow-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <div className="flex items-center justify-center space-x-4 mb-4">
                <Clock className="w-10 h-10 text-yellow-600" />
                <h2 className="text-3xl font-bold text-gray-900">Limited Stock Alert</h2>
              </div>
              <p className="text-xl text-gray-600">Hurry! These items are running out fast</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {limitedStock.map((product) => (
                <div key={product.id} className="bg-white rounded-xl shadow-lg p-6 border-2 border-yellow-300">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-32 object-cover rounded-lg mb-4"
                  />
                  <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">{product.name}</h3>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <span className="text-xl font-bold text-gray-900">${getEffectivePrice(product).toFixed(2)}</span>
                      {(product.discount || product.offerPrice) && product.price !== getEffectivePrice(product) && (
                        <span className="text-sm text-gray-500 line-through">${product.price.toFixed(2)}</span>
                      )}
                    </div>
                    <span className="bg-red-100 text-red-800 px-2 py-1 rounded-full text-xs font-bold">
                      Only {product.stock} left!
                    </span>
                  </div>
                  <button
                    onClick={() => handleAddToCart(product)}
                    className="w-full bg-yellow-500 text-white py-2 rounded-lg hover:bg-yellow-600 transition-colors font-semibold"
                  >
                    Buy Now
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Expiring Soon Section */}
      {expiringSoon.length > 0 && (
        <section className="py-16 bg-red-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <div className="flex items-center justify-center space-x-4 mb-4">
                <Calendar className="w-10 h-10 text-red-600" />
                <h2 className="text-3xl font-bold text-gray-900">Expiring Soon</h2>
              </div>
              <p className="text-xl text-gray-600">Get these items before they expire</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {expiringSoon.map((product) => (
                <div key={product.id} className="bg-white rounded-xl shadow-lg p-6 border-2 border-red-300">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-32 object-cover rounded-lg mb-4"
                  />
                  <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">{product.name}</h3>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <span className="text-xl font-bold text-gray-900">${getEffectivePrice(product).toFixed(2)}</span>
                      {(product.discount || product.offerPrice) && product.price !== getEffectivePrice(product) && (
                        <span className="text-sm text-gray-500 line-through">${product.price.toFixed(2)}</span>
                      )}
                    </div>
                    <span className="bg-red-100 text-red-800 px-2 py-1 rounded-full text-xs font-bold">
                      Expires: {new Date(product.expiryDate!).toLocaleDateString()}
                    </span>
                  </div>
                  <button
                    onClick={() => handleAddToCart(product)}
                    className="w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition-colors font-semibold"
                  >
                    Buy Before Expiry
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* New Arrivals */}
      <section className="py-16 bg-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">New Arrivals</h2>
              <p className="text-gray-600">Fresh products just added to our collection</p>
            </div>
            <Link to="/products" className="flex items-center text-purple-600 hover:text-purple-700 font-semibold">
              View All <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {newArrivals.map((product) => (
              <div key={product.id} className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group">
                <div className="relative">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="bg-purple-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center">
                      <Gift className="w-3 h-3 mr-1" />
                      New
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">{product.name}</h3>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl font-bold text-purple-600">${getEffectivePrice(product).toFixed(2)}</span>
                      {(product.discount || product.offerPrice) && product.price !== getEffectivePrice(product) && (
                        <span className="text-sm text-gray-500 line-through">${product.price.toFixed(2)}</span>
                      )}
                    </div>
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Featured Products
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group transform hover:-translate-y-2"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="bg-blue-600 text-white px-2 py-1 rounded-lg text-xs font-semibold">
                      {product.category}
                    </span>
                  </div>
                  <div className="absolute top-3 right-3">
                    <button 
                      onClick={() => handleViewDetails(product)}
                      className="bg-white/90 backdrop-blur-sm p-2 rounded-full hover:bg-white transition-colors shadow-lg"
                    >
                      <Eye className="w-4 h-4 text-gray-600 hover:text-blue-500" />
                    </button>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                    {product.name}
                  </h3>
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
                    <span className="text-sm text-gray-600 ml-2">
                      ({product.reviews})
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-blue-600">
                      ${getEffectivePrice(product).toFixed(2)}
                    </span>
                    {(product.discount || product.offerPrice) && product.price !== getEffectivePrice(product) && (
                      <span className="text-sm text-gray-500 line-through ml-2">${product.price.toFixed(2)}</span>
                    )}
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                      product.stock > 10 
                        ? 'bg-green-100 text-green-800' 
                        : product.stock > 0 
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {product.stock > 0 ? `${product.stock} left` : 'Out of stock'}
                    </span>
                  </div>
                  <div className="mt-2">
                    <button
                    onClick={() => handleAddToCart(product)}
                    disabled={product.stock === 0}
                    className="w-full mt-4 flex items-center justify-center px-4 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-gray-300 disabled:to-gray-400 text-white rounded-xl font-semibold disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                  >
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                  </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              to="/products"
              className="inline-flex items-center px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
            >
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Why Choose ShopSmart?</h2>
            <p className="text-xl text-gray-300">Trusted by thousands of customers worldwide</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-blue-400 mb-2">
                {products.length}+
              </div>
              <div className="text-gray-300">Products Available</div>
              <div className="text-sm text-gray-400 mt-1">Across {Object.keys(categories).length} categories</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-400 mb-2">10k+</div>
              <div className="text-gray-300">Happy Customers</div>
              <div className="text-sm text-gray-400 mt-1">And growing every day</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-400 mb-2">99%</div>
              <div className="text-gray-300">Customer Satisfaction</div>
              <div className="text-sm text-gray-400 mt-1">Based on reviews</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-400 mb-2">24/7</div>
              <div className="text-gray-300">Customer Support</div>
              <div className="text-sm text-gray-400 mt-1">Always here to help</div>
            </div>
          </div>
        </div>
      </section>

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

      {/* Innovative Features */}
      <InnovativeFeatures
        products={products}
        onAddToCart={handleAddToCart}
        onViewDetails={handleViewDetails}
        onWishlistToggle={handleWishlistToggle}
        isInWishlist={isInWishlist}
      />
    </div>
  );
};

export default HomePage;