import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Package, TrendingUp, ShoppingCart, Eye, Star } from 'lucide-react';
import { useProducts } from '../contexts/ProductContext';
import { useCart } from '../contexts/CartContext';
import { useWishlist } from '../contexts/WishlistContext';
import ProductDetailModal from '../components/ProductDetailModal';

const CategoriesPage: React.FC = () => {
  const { products, getEffectivePrice, getAllCategories } = useProducts();
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const [selectedProduct, setSelectedProduct] = React.useState<any>(null);

  const categories = [
    {
      name: 'Electronics',
      image: 'https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=600',
      description: 'Latest gadgets, smartphones, laptops, and electronic accessories',
      color: 'blue'
    },
    {
      name: 'Clothing',
      image: 'https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=600',
      description: 'Latest gadgets, smartphones, laptops, and electronic accessories',
      color: 'blue'
    },
    {
      name: 'Clothing',
      image: 'https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=600',
      description: 'Fashion apparel, shoes, and accessories for all occasions',
      color: 'pink'
    },
    {
      name: 'Home',
      image: 'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=600',
      description: 'Home decor, kitchen essentials, and smart home devices',
      color: 'green'
    },
    {
      name: 'Garden',
      image: 'https://images.pexels.com/photos/1084199/pexels-photo-1084199.jpeg?auto=compress&cs=tinysrgb&w=600',
      description: 'Garden tools, plants, outdoor equipment, and landscaping',
      color: 'emerald'
    },
    {
      name: 'Books',
      image: 'https://images.pexels.com/photos/159866/books-book-pages-read-literature-159866.jpeg?auto=compress&cs=tinysrgb&w=600',
      description: 'Educational books, novels, technical guides, and digital content',
      color: 'purple'
    },
    {
      name: 'Furniture',
      image: 'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=600',
      description: 'Modern furniture, office chairs, tables, and home furnishing',
      color: 'amber'
    },
    {
      name: 'Jewellery',
      image: 'https://images.pexels.com/photos/1232931/pexels-photo-1232931.jpeg?auto=compress&cs=tinysrgb&w=600',
      description: 'Fine jewelry, watches, rings, necklaces, and accessories',
      color: 'rose'
    },
    {
      name: 'Food',
      image: 'https://images.pexels.com/photos/1638280/pexels-photo-1638280.jpeg?auto=compress&cs=tinysrgb&w=600',
      description: 'Organic food, gourmet items, spices, and specialty ingredients',
      color: 'orange'
    },
    {
      name: 'Stationery',
      image: 'https://images.pexels.com/photos/159866/books-book-pages-read-literature-159866.jpeg?auto=compress&cs=tinysrgb&w=600',
      description: 'Office supplies, notebooks, pens, and art materials',
      color: 'indigo'
    },
    {
      name: 'Sports',
      image: 'https://images.pexels.com/photos/3822864/pexels-photo-3822864.jpeg?auto=compress&cs=tinysrgb&w=600',
      description: 'Sports equipment, fitness gear, and outdoor activities',
      color: 'red'
    },
    {
      name: 'Beauty',
      image: 'https://images.pexels.com/photos/3762879/pexels-photo-3762879.jpeg?auto=compress&cs=tinysrgb&w=600',
      description: 'Skincare, makeup, hair care, and personal grooming products',
      color: 'pink'
    },
    {
      name: 'Toys',
      image: 'https://images.pexels.com/photos/163064/play-stone-network-networked-interactive-163064.jpeg?auto=compress&cs=tinysrgb&w=600',
      description: 'Toys, games, puzzles, and entertainment for all ages',
      color: 'yellow'
    },
    {
      name: 'Automotive',
      image: 'https://images.pexels.com/photos/3807277/pexels-photo-3807277.jpeg?auto=compress&cs=tinysrgb&w=600',
      description: 'Car accessories, tools, and automotive maintenance products',
      color: 'gray'
    },
    {
      name: 'Health',
      image: 'https://images.pexels.com/photos/3683074/pexels-photo-3683074.jpeg?auto=compress&cs=tinysrgb&w=600',
      description: 'Health supplements, medical devices, and wellness products',
      color: 'teal'
    },
    {
      name: 'Music',
      image: 'https://images.pexels.com/photos/1407322/pexels-photo-1407322.jpeg?auto=compress&cs=tinysrgb&w=600',
      description: 'Musical instruments, audio equipment, and music accessories',
      color: 'violet'
    },
    {
      name: 'Pet Supplies',
      image: 'https://images.pexels.com/photos/1108099/pexels-photo-1108099.jpeg?auto=compress&cs=tinysrgb&w=600',
      description: 'Pet food, toys, accessories, and care products',
      color: 'lime'
    },
    {
      name: 'Office Supplies',
      image: 'https://images.pexels.com/photos/159866/books-book-pages-read-literature-159866.jpeg?auto=compress&cs=tinysrgb&w=600',
      description: 'Office equipment, supplies, and business essentials',
      color: 'slate'
    },
    {
      name: 'Baby & Kids',
      image: 'https://images.pexels.com/photos/1148998/pexels-photo-1148998.jpeg?auto=compress&cs=tinysrgb&w=600',
      description: 'Baby products, kids clothing, toys, and care items',
      color: 'cyan'
    },
    {
      name: 'Travel',
      image: 'https://images.pexels.com/photos/1008155/pexels-photo-1008155.jpeg?auto=compress&cs=tinysrgb&w=600',
      description: 'Luggage, travel accessories, and vacation essentials',
      color: 'sky'
    },
    {
      name: 'Outdoor',
      image: 'https://images.pexels.com/photos/1687845/pexels-photo-1687845.jpeg?auto=compress&cs=tinysrgb&w=600',
      description: 'Camping gear, hiking equipment, and outdoor adventure items',
      color: 'emerald'
    },
    {
      name: 'Photography',
      image: 'https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=600',
      description: 'Cameras, lenses, tripods, and photography accessories',
      color: 'indigo'
    },
    {
      name: 'Gaming',
      image: 'https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg?auto=compress&cs=tinysrgb&w=600',
      description: 'Gaming consoles, accessories, and gaming equipment',
      color: 'purple'
    },
    {
      name: 'Appliances',
      image: 'https://images.pexels.com/photos/4226796/pexels-photo-4226796.jpeg?auto=compress&cs=tinysrgb&w=600',
      description: 'Home appliances, kitchen equipment, and electrical devices',
      color: 'blue'
    },
    {
      name: 'Crafts & Hobbies',
      image: 'https://images.pexels.com/photos/3738673/pexels-photo-3738673.jpeg?auto=compress&cs=tinysrgb&w=600',
      description: 'Craft supplies, hobby materials, and creative tools',
      color: 'pink'
    },
    {
      name: 'Tools & Hardware',
      image: 'https://images.pexels.com/photos/162553/keys-workshop-mechanic-tools-162553.jpeg?auto=compress&cs=tinysrgb&w=600',
      description: 'Power tools, hand tools, and hardware supplies',
      color: 'orange'
    },
    {
      name: 'Watches & Accessories',
      image: 'https://images.pexels.com/photos/1232931/pexels-photo-1232931.jpeg?auto=compress&cs=tinysrgb&w=600',
      description: 'Watches, smartwatches, and fashion accessories',
      color: 'gold'
    }
  ];

  // Generate categories dynamically from products
  const dynamicCategories = getAllCategories().map(categoryName => {
    const existingCategory = categories.find(cat => cat.name === categoryName);
    return existingCategory || {
      name: categoryName,
      image: 'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=600',
      description: `Explore our ${categoryName.toLowerCase()} collection`,
      color: 'blue'
    };
  });

  const getCategoryStats = (categoryName: string) => {
    const categoryProducts = products.filter(p => p.category === categoryName);
    const totalStock = categoryProducts.reduce((sum, p) => sum + p.stock, 0);
    const avgPrice = categoryProducts.reduce((sum, p) => sum + getEffectivePrice(p), 0) / categoryProducts.length;
    
    return {
      count: categoryProducts.length,
      totalStock,
      avgPrice: avgPrice || 0,
      products: categoryProducts.slice(0, 4) // Show 4 products per category
    };
  };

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
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Product Categories
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore our diverse range of products across multiple categories. 
            Find exactly what you're looking for with our organized catalog.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="space-y-16 mb-16">
          {dynamicCategories.map((category, index) => {
            const stats = getCategoryStats(category.name);
            return (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-xl overflow-hidden"
              >
                {/* Category Header */}
                <Link
                  to={`/categories/${category.name}`}
                  className="group relative overflow-hidden block"
                >
                  <div className="relative">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                  </div>
                  
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-2xl font-bold">{category.name}</h2>
                      <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                    </div>
                    
                    <p className="text-white/90 mb-4 leading-relaxed text-sm">
                      {category.description}
                    </p>
                    
                    <div className="grid grid-cols-3 gap-2 mb-4">
                      <div className="text-center">
                        <div className="text-xl font-bold">{stats.count}</div>
                        <div className="text-white/80 text-sm">Products</div>
                      </div>
                      <div className="text-center">
                        <div className="text-xl font-bold">{stats.totalStock}</div>
                        <div className="text-white/80 text-sm">In Stock</div>
                      </div>
                      <div className="text-center">
                        <div className="text-xl font-bold">${stats.avgPrice.toFixed(0)}</div>
                        <div className="text-white/80 text-sm">Avg Price</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium">
                        Explore Category
                      </span>
                      <div className="flex items-center space-x-2 text-sm">
                        <TrendingUp className="w-4 h-4" />
                        <span>Popular</span>
                      </div>
                    </div>
                  </div>
                </Link>

                {/* Category Products */}
                {stats.products.length > 0 && (
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold text-gray-900">Featured Products</h3>
                      <Link
                        to={`/categories/${category.name}`}
                        className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                      >
                        View All →
                      </Link>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      {stats.products.map((product: any) => (
                        <div key={product.id} className="bg-gray-50 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden group">
                          <div className="relative overflow-hidden">
                            <img
                              src={product.image}
                              alt={product.name}
                              className="w-full h-32 object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                            <div className="absolute top-2 right-2">
                              <button 
                                onClick={() => handleViewDetails(product)}
                                className="bg-white/90 backdrop-blur-sm p-1.5 rounded-full hover:bg-white transition-colors shadow-lg"
                              >
                                <Eye className="w-3 h-3 text-gray-600 hover:text-blue-500" />
                              </button>
                            </div>
                          </div>
                          <div className="p-3">
                            <div className="flex items-center justify-between mb-1">
                              <div className="flex items-center">
                                <Star className="w-3 h-3 text-yellow-400 fill-current" />
                                <span className="text-xs text-gray-600 ml-1">{product.rating}</span>
                              </div>
                              <span className={`text-xs px-2 py-1 rounded-full ${
                                product.stock > 10 
                                  ? 'bg-green-100 text-green-800' 
                                  : product.stock > 0 
                                  ? 'bg-yellow-100 text-yellow-800'
                                  : 'bg-red-100 text-red-800'
                              }`}>
                                {product.stock > 0 ? `${product.stock} left` : 'Out of stock'}
                              </span>
                            </div>
                            <h4 className="text-sm font-semibold text-gray-900 mb-1 line-clamp-2">{product.name}</h4>
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center space-x-1">
                                <span className="text-lg font-bold text-gray-900">${getEffectivePrice(product).toFixed(2)}</span>
                                {(product.discount || product.offerPrice) && product.price !== getEffectivePrice(product) && (
                                  <span className="text-xs text-gray-500 line-through">${product.price.toFixed(2)}</span>
                                )}
                              </div>
                            </div>
                            <button
                              onClick={() => handleAddToCart(product)}
                              disabled={product.stock === 0}
                              className="w-full flex items-center justify-center px-3 py-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-gray-300 disabled:to-gray-400 text-white rounded-lg font-semibold disabled:cursor-not-allowed transition-all duration-300 text-sm"
                            >
                              <ShoppingCart className="w-3 h-3 mr-1" />
                              {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Quick Stats */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl shadow-2xl p-8 md:p-12 text-white mb-16">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-4">Our Catalog at a Glance</h2>
            <p className="text-xl opacity-90">Comprehensive inventory across all categories</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <Package className="w-8 h-8 mx-auto mb-3" />
              <div className="text-3xl font-bold mb-2">{products.length}</div>
              <div className="text-blue-200">Total Products</div>
            </div>
            <div className="text-center">
              <TrendingUp className="w-8 h-8 mx-auto mb-3" />
              <div className="text-3xl font-bold mb-2">12</div>
              <div className="text-blue-200">Categories</div>
            </div>
            <div className="text-center">
              <Package className="w-8 h-8 mx-auto mb-3" />
              <div className="text-3xl font-bold mb-2">{products.reduce((sum, p) => sum + p.stock, 0)}</div>
              <div className="text-blue-200">Items in Stock</div>
            </div>
            <div className="text-center">
              <TrendingUp className="w-8 h-8 mx-auto mb-3" />
              <div className="text-3xl font-bold mb-2">4.6</div>
              <div className="text-blue-200">Avg Rating</div>
            </div>
          </div>
        </div>

        {/* Featured Categories */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Shop by Category?</h2>
          <p className="text-xl text-gray-600 mb-8">
            Shopping by category helps you find exactly what you need faster and discover related products
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
            <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Package className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Organized Shopping</h3>
            <p className="text-gray-600">
              Find products quickly with our well-organized category structure
            </p>
          </div>
          
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Discover More</h3>
            <p className="text-gray-600">
              Explore related products and find items you didn't know you needed
            </p>
          </div>
          
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
            <div className="w-16 h-16 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <ArrowRight className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Easy Navigation</h3>
            <p className="text-gray-600">
              Navigate through our catalog with intuitive category-based browsing
            </p>
          </div>
        </div>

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

export default CategoriesPage;