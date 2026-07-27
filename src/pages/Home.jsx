import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Zap, Package, TrendingUp, Tag } from 'lucide-react';
import { useProducts } from '../context/ProductContext';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import ProductCard from '../components/products/ProductCard';
import CategoryCard from '../components/products/CategoryCard';
import Loader from '../components/common/Loader';
import { categories, features } from '../data/mockData';

const Home = () => {
  const { products, loading } = useProducts();
  const { getCartCount, getCartTotal } = useCart();
  const { user } = useAuth();

  const formatCategoryName = (slug) => {
    if (typeof slug !== 'string') {
      if (slug?.slug) return slug.slug
        .split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
      if (slug?.name) return slug.name;
      return 'Category';
    }

    return slug
      .split('-')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  const getCategoryIcon = (category) => {
    const icons = {
      'smartphones': 'laptop',
      'laptops': 'laptop',
      'fragrances': 'heart',
      'skincare': 'heart',
      'groceries': 'home',
      'home-decoration': 'home',
      'furniture': 'home',
      'tops': 'shirt',
      'womens-dresses': 'shirt',
      'womens-shoes': 'shirt',
      'mens-shirts': 'shirt',
      'mens-shoes': 'shirt',
      'mens-watches': 'watch',
      'womens-watches': 'watch',
      'womens-bags': 'watch',
      'womens-jewellery': 'watch',
      'sunglasses': 'watch',
      'automotive': 'activity',
      'motorcycle': 'activity',
      'lighting': 'home',
    };
    return icons[category] || 'home';
  };

  if (loading) return <Loader />;

  const topRated = [...products].sort((a, b) => b.rating - a.rating).slice(0, 5);
  const newArrivals = products.slice(0, 5);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-16 animate-fade-in">

      {/* Hero Section */}
      <section className="relative bg-white border border-gray-200 rounded-3xl p-8 md:p-12 overflow-hidden shadow-lg">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-sky-300/10 via-transparent to-transparent"></div>
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div className="max-w-2xl">
            <p className="text-sky-300 font-medium mb-2 flex items-center gap-2 text-lg">
              Hello <span></span>
            </p>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Welcome back, <span className="text-sky-300">{user?.name || 'User'}!</span>
            </h1>
            <p className="text-gray-600 text-lg mb-8">
              Discover today's picks — hand-curated products across electronics, fashion, and more.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/shop" className="btn-primary flex items-center gap-2">
                Shop Now <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/shop" className="btn-outline">
                View All Products
              </Link>
            </div>
          </div>

          <div className="flex flex-col gap-4 w-full md:w-auto">
            <div className="bg-sky-300/10 border border-sky-300/30 rounded-2xl p-6 text-center">
              <div className="text-3xl font-bold text-sky-300">20+</div>
              <div className="text-sm text-gray-600">Products Available</div>
            </div>
            <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 text-center">
              <div className="text-3xl font-bold text-gray-900">Free</div>
              <div className="text-sm text-gray-600">Delivery on $999+</div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Row */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="stat-card">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-sky-300/10 rounded-lg"><Package className="w-6 h-6 text-sky-300" /></div>
            <span className="text-2xl font-bold text-gray-900">{getCartCount()}</span>
          </div>
          <div className="text-sm text-gray-600">Cart Items</div>
          <div className="text-xs text-gray-500">In your bag</div>
        </div>
        <div className="stat-card">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-blue-500/10 rounded-lg"><TrendingUp className="w-6 h-6 text-blue-500" /></div>
            <span className="text-2xl font-bold text-gray-900">${getCartTotal().toFixed(2)}</span>
          </div>
          <div className="text-sm text-gray-600">Cart Value</div>
          <div className="text-xs text-gray-500">Ready to checkout</div>
        </div>
        <div className="stat-card">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-yellow-500/10 rounded-lg"><Star className="w-6 h-6 text-yellow-500" /></div>
            <span className="text-2xl font-bold text-gray-900">5</span>
          </div>
          <div className="text-sm text-gray-600">Top Products</div>
          <div className="text-xs text-gray-500">Highly rated</div>
        </div>
        <div className="stat-card">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-purple-500/10 rounded-lg"><Tag className="w-6 h-6 text-purple-500" /></div>
            <span className="text-2xl font-bold text-gray-900">{categories.length}</span>
          </div>
          <div className="text-sm text-gray-600">Categories</div>
          <div className="text-xs text-gray-500">To explore</div>
        </div>
      </section>

      {/* Categories */}
      <section>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Shop by Category</h2>
          <Link to="/shop" className="text-sky-300 text-sm font-medium flex items-center gap-1 hover:gap-2 transition-all">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.slice(0, 6).map((cat, index) => {
            const categoryName = typeof cat === 'string' ? cat : (cat.slug || cat.name || `Category ${index}`);

            return (
              <CategoryCard
                key={index}
                category={{
                  name: formatCategoryName(categoryName),
                  icon: getCategoryIcon(categoryName),
                  count: products.filter(p =>
                    p.category?.toLowerCase().includes(categoryName.toLowerCase())
                  ).length,
                }}
              />
            );
          })}
        </div>
      </section>

      {/* Top Rated & New Arrivals */}
      <section className="grid md:grid-cols-2 gap-8">
        <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <Star className="text-yellow-500 w-5 h-5" /> Top Rated
            </h2>
            <Link to="/shop" className="text-sky-300 text-xs font-medium">See all →</Link>
          </div>
          <div className="space-y-3">
            {topRated.map((product) => (
              <div key={product.id} className="flex items-center gap-4 bg-gray-50 p-3 rounded-xl border border-gray-200 hover:border-sky-300 transition-colors">
                <img src={product.thumbnail} alt={product.title} className="w-16 h-16 object-contain bg-white rounded-lg p-1" />
                <div className="flex-grow">
                  <h3 className="text-sm font-medium text-gray-700 line-clamp-1">{product.title}</h3>
                  <p className="text-sky-300 font-bold">${product.price.toFixed(2)}</p>
                </div>
                <button className="p-2 bg-sky-300/10 rounded-lg text-sky-300 hover:bg-sky-300 hover:text-white transition-colors">
                  <Zap className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <Zap className="text-sky-300 w-5 h-5" /> New Arrivals
            </h2>
            <Link to="/shop" className="text-sky-300 text-xs font-medium">See all →</Link>
          </div>
          <div className="space-y-3">
            {newArrivals.map((product) => (
              <div key={product.id} className="flex items-center gap-4 bg-gray-50 p-3 rounded-xl border border-gray-200 hover:border-sky-300 transition-colors">
                <img src={product.thumbnail} alt={product.title} className="w-16 h-16 object-contain bg-white rounded-lg p-1" />
                <div className="flex-grow">
                  <h3 className="text-sm font-medium text-gray-700 line-clamp-1">{product.title}</h3>
                  <p className="text-sky-300 font-bold">${product.price.toFixed(2)}</p>
                </div>
                <button className="p-2 bg-sky-300/10 rounded-lg text-sky-300 hover:bg-sky-300 hover:text-white transition-colors">
                  <Zap className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="grid md:grid-cols-3 gap-4">
        {features.map((feature, idx) => (
          <div key={idx} className="stat-card flex items-center gap-4">
            <div className="p-3 bg-sky-300/10 rounded-xl text-sky-300 text-2xl">
              {feature.icon === 'truck' && '🚚'}
              {feature.icon === 'shield' && '🛡️'}
              {feature.icon === 'tag' && '🏷️'}
            </div>
            <div>
              <h3 className="font-bold text-gray-900">{feature.title}</h3>
              <p className="text-sm text-gray-600">{feature.description}</p>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
};

export default Home;