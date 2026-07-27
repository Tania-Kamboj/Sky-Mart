import React, { createContext, useState, useEffect, useContext } from 'react';
import { api } from '../utils/api';

export const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    category: '',
    search: '',
    sortBy: 'default',
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        console.log('Fetching products...');
        
        // Fetch products
        const productsData = await api.getProducts(100);
        console.log('Products received:', productsData);
        
        // Fetch categories
        const categoriesData = await api.getCategories();
        console.log('Categories received:', categoriesData);
        
        // DummyJSON returns products in products array
        const productsList = productsData.products || productsData;
        
        // DummyJSON returns categories as array of strings or objects
        const categoriesList = categoriesData.map(cat => {
          if (typeof cat === 'string') return cat;
          if (cat.slug) return cat.slug;
          if (cat.name) return cat.name;
          return cat;
        }).filter(Boolean);
        
        console.log('Processed products:', productsList.length);
        console.log('Processed categories:', categoriesList);
        
        setProducts(productsList);
        setCategories(categoriesList);
        setError(null);
      } catch (err) {
        console.error('Error fetching data:', err);
        setError('Failed to fetch products');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const getFilteredProducts = () => {
    let filtered = [...products];

    // Category filter
    if (filters.category) {
      filtered = filtered.filter(p => {
        const productCategory = p.category?.toLowerCase() || '';
        const filterCategory = filters.category.toLowerCase();
        return productCategory === filterCategory || 
               productCategory.includes(filterCategory) ||
               filterCategory.includes(productCategory);
      });
    }

    // Search filter
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      filtered = filtered.filter(p =>
        p.title?.toLowerCase().includes(searchLower) ||
        p.description?.toLowerCase().includes(searchLower) ||
        p.category?.toLowerCase().includes(searchLower) ||
        p.brand?.toLowerCase().includes(searchLower)
      );
    }

    // Sort
    switch (filters.sortBy) {
      case 'price-low':
        filtered.sort((a, b) => (a.price || 0) - (b.price || 0));
        break;
      case 'price-high':
        filtered.sort((a, b) => (b.price || 0) - (a.price || 0));
        break;
      case 'rating':
        filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0));
        break;
      default:
        break;
    }

    return filtered;
  };

  const updateFilters = (newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  };

  const resetFilters = () => {
    setFilters({
      category: '',
      search: '',
      sortBy: 'default',
    });
  };

  const value = {
    products,
    categories,
    loading,
    error,
    filters,
    getFilteredProducts,
    updateFilters,
    resetFilters,
  };

  return <ProductContext.Provider value={value}>{children}</ProductContext.Provider>;
};

export const useProducts = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error('useProducts must be used within ProductProvider');
  }
  return context;
};