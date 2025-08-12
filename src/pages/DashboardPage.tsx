import React from 'react';
import { BarChart3, Users, ShoppingBag, DollarSign, TrendingUp, Package } from 'lucide-react';
import { useProducts } from '../contexts/ProductContext';

const DashboardPage: React.FC = () => {
  const { products } = useProducts();

  const totalProducts = products.length;
  const totalStock = products.reduce((sum, product) => sum + product.stock, 0);
  const lowStockProducts = products.filter(product => product.stock < 10).length;
  const totalValue = products.reduce((sum, product) => sum + (product.price * product.stock), 0);

  const categories = Array.from(new Set(products.map(p => p.category)));
  const categoryStats = categories.map(category => {
    const categoryProducts = products.filter(p => p.category === category);
    return {
      name: category,
      count: categoryProducts.length,
      stock: categoryProducts.reduce((sum, p) => sum + p.stock, 0),
      value: categoryProducts.reduce((sum, p) => sum + (p.price * p.stock), 0),
    };
  });

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">Overview of your store performance</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Products</p>
                <p className="text-3xl font-bold text-gray-900">{totalProducts}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-full">
                <Package className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Stock</p>
                <p className="text-3xl font-bold text-gray-900">{totalStock}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <ShoppingBag className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Low Stock Items</p>
                <p className="text-3xl font-bold text-gray-900">{lowStockProducts}</p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-full">
                <TrendingUp className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Inventory Value</p>
                <p className="text-3xl font-bold text-gray-900">${totalValue.toLocaleString()}</p>
              </div>
              <div className="p-3 bg-purple-100 rounded-full">
                <DollarSign className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Category Stats */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Category Overview</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Category</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Products</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Total Stock</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Value</th>
                </tr>
              </thead>
              <tbody>
                {categoryStats.map((category) => (
                  <tr key={category.name} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-4 px-4 font-medium text-gray-900">{category.name}</td>
                    <td className="py-4 px-4 text-gray-700">{category.count}</td>
                    <td className="py-4 px-4 text-gray-700">{category.stock}</td>
                    <td className="py-4 px-4 text-gray-700">${category.value.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Low Stock Alert */}
        {lowStockProducts > 0 && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
            <div className="flex items-center space-x-2 mb-4">
              <TrendingUp className="w-5 h-5 text-yellow-600" />
              <h2 className="text-lg font-semibold text-yellow-900">Low Stock Alert</h2>
            </div>
            <p className="text-yellow-800">
              You have {lowStockProducts} product{lowStockProducts !== 1 ? 's' : ''} with low stock (less than 10 items).
              Consider restocking these items soon.
            </p>
            <div className="mt-4">
              {products
                .filter(product => product.stock < 10)
                .slice(0, 5)
                .map(product => (
                  <div key={product.id} className="flex items-center justify-between py-2 border-b border-yellow-200 last:border-b-0">
                    <span className="font-medium text-yellow-900">{product.name}</span>
                    <span className="text-yellow-700">{product.stock} in stock</span>
                  </div>
                ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardPage;