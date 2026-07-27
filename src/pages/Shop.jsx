import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { useProducts } from '../context/ProductContext';
import ProductCard from '../components/products/ProductCard';
import Loader from '../components/common/Loader';

const Shop = () => {
  const { products, categories, loading, filters, updateFilters, resetFilters, getFilteredProducts } = useProducts();
  const [searchInput, setSearchInput] = useState('');

  const filteredProducts = getFilteredProducts();

  const handleSearch = (e) => {
    e.preventDefault();
    updateFilters({ search: searchInput });
  };

  const formatCategoryName = (slug) => {
    return slug
      .split('-')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">All Products</h1>
        <p className="text-gray-600">{filteredProducts.length} products found</p>
      </div>

      {/* Sticky Filters Bar */}
      <div className="sticky top-20 z-30 bg-offwhite/95 backdrop-blur-md py-4 -mx-4 px-4 sm:px-0">
        <div className="bg-white border border-gray-200 rounded-2xl p-4 flex flex-col md:flex-row gap-4 shadow-lg">
          <form onSubmit={handleSearch} className="flex-grow relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="input-field pl-12"
            />
          </form>
          
          {/* Categories Dropdown */}
          <select
            value={filters.category}
            onChange={(e) => updateFilters({ category: e.target.value })}
            className="input-field md:w-48 bg-white"
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {formatCategoryName(cat)}
              </option>
            ))}
          </select>

          {/* Sort Dropdown */}
          <select
            value={filters.sortBy}
            onChange={(e) => updateFilters({ sortBy: e.target.value })}
            className="input-field md:w-48 bg-white"
          >
            <option value="default">Featured</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
      </div>

      {/* Products Grid */}
      <div className="mt-8">
        {loading ? (
          <div className="flex justify-center py-20">
            <Loader />
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-20 bg-white border border-gray-200 rounded-2xl">
            <p className="text-gray-600 text-lg mb-4">No products found matching your criteria.</p>
            <button 
              onClick={resetFilters} 
              className="bg-sky-300 hover:bg-sky-400 text-white font-medium py-2 px-6 rounded-xl transition-all"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Shop;