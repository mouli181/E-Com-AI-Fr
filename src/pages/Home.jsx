import { useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import api from '../services/api';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [productsRes, categoriesRes] = await Promise.all([
          api.get('/products'),
          api.get('/categories')
        ]);
        setProducts(productsRes.data);
        setCategories(categoriesRes.data);
      } catch (err) {
        setError('Failed to load catalog data.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const [searchQuery, setSearchQuery] = useState('');

  // Group products by category, applying search filter first
  const filteredProducts = products.filter(product => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return product.name.toLowerCase().includes(q) || 
           product.description.toLowerCase().includes(q) ||
           (product.category && product.category.name.toLowerCase().includes(q));
  });

  const productsByCategory = categories.map(category => ({
    ...category,
    items: filteredProducts.filter(product => product.category && product.category.id === category.id)
  })).filter(cat => cat.items.length > 0);
  const [currentSlide, setCurrentSlide] = useState(0);

  const heroSlides = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&q=80",
      title: "Elevate Your",
      highlight: "Lifestyle.",
      desc: "Discover our curated collection of premium tech, fashion, and living essentials."
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1600&q=80",
      title: "Spring Collection",
      highlight: "Has Arrived.",
      desc: "Refresh your wardrobe with our latest high-fashion drops."
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=1600&q=80",
      title: "Smart Home",
      highlight: "Revolution.",
      desc: "Transform your living space with cutting-edge tech gadgets."
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  return (
    <div className="py-8 space-y-16">
      {/* Hero Carousel */}
      <div className="relative bg-gray-900 rounded-3xl overflow-hidden shadow-2xl h-[500px]">
        {heroSlides.map((slide, index) => (
          <div 
            key={slide.id} 
            className={`absolute inset-0 transition-opacity duration-1000 ${index === currentSlide ? 'opacity-100 z-20' : 'opacity-0 z-10'}`}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/70 to-transparent z-10"></div>
            <img 
              src={slide.image} 
              alt={slide.title} 
              className="absolute inset-0 w-full h-full object-cover opacity-60"
            />
            <div className="relative z-20 p-12 lg:p-24 max-w-3xl h-full flex flex-col justify-center">
              <h1 className="text-5xl lg:text-7xl font-extrabold text-white tracking-tight mb-6 transform transition-all duration-700 translate-y-0">
                {slide.title} <br/><span className="text-indigo-400">{slide.highlight}</span>
              </h1>
              <p className="text-xl text-gray-200 mb-8 max-w-xl">
                {slide.desc}
              </p>
              <div>
                <button className="bg-white text-gray-900 hover:bg-gray-100 font-bold py-4 px-8 rounded-full transition-all shadow-lg transform hover:-translate-y-1">
                  Shop Collection
                </button>
              </div>
            </div>
          </div>
        ))}
        {/* Carousel Indicators */}
        <div className="absolute bottom-6 left-0 right-0 z-30 flex justify-center gap-3">
          {heroSlides.map((_, idx) => (
            <button 
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-2 rounded-full transition-all duration-300 ${idx === currentSlide ? 'w-8 bg-indigo-500' : 'w-2 bg-gray-400 hover:bg-white'}`}
            />
          ))}
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
        </div>
      ) : error ? (
        <div className="text-center text-red-600 p-4 bg-red-50 rounded-lg max-w-2xl mx-auto">
          {error}
        </div>
      ) : productsByCategory.length === 0 ? (
        <div className="text-center py-16 px-4">
          <div className="bg-white rounded-3xl p-12 max-w-lg mx-auto shadow-sm border border-gray-100 flex flex-col items-center">
            <Search className="w-12 h-12 text-gray-300 mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">No products found</h3>
            <p className="text-gray-500 text-center">
              {searchQuery ? `We couldn't find anything matching "${searchQuery}". Try adjusting your search term or browsing categories.` : "No products available at the moment."}
            </p>
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="mt-6 px-6 py-2 bg-indigo-50 text-indigo-600 font-semibold rounded-full hover:bg-indigo-100 transition-colors">
                Clear Search
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-16">
          {/* Search Bar */}
          <div className="max-w-3xl mx-auto relative z-40 transform -translate-y-6">
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400 group-focus-within:text-indigo-600 transition-colors" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for products, categories, or keywords..."
                className="block w-full pl-14 pr-6 py-5 border-2 border-transparent bg-white shadow-lg rounded-2xl leading-5 focus:outline-none focus:ring-0 focus:border-indigo-500 transition-all text-lg font-medium placeholder-gray-400 text-gray-900"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute inset-y-0 right-0 pr-6 flex items-center text-sm font-semibold text-gray-400 hover:text-indigo-600 transition-colors"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Category Navigation Pills */}
          <div className="flex flex-wrap gap-4 justify-center py-4 sticky top-[72px] z-30 bg-gray-50/90 backdrop-blur-md">
            {productsByCategory.map((category) => (
              <a 
                key={category.id} 
                href={`#cat-${category.id}`}
                className="px-6 py-2 bg-white text-indigo-900 border border-indigo-100 hover:bg-indigo-50 hover:border-indigo-300 font-semibold rounded-full shadow-sm transition-all transform hover:-translate-y-1"
              >
                {category.name}
              </a>
            ))}
          </div>

          {productsByCategory.map((category) => (
            <div key={category.id} id={`cat-${category.id}`} className="relative scroll-mt-32">
              <div className="flex items-end justify-between mb-8 border-b border-gray-200 pb-4">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 tracking-tight">{category.name}</h2>
                  <p className="text-gray-500 mt-2">{category.description}</p>
                </div>
                <button className="text-indigo-600 font-semibold hover:text-indigo-800 transition-colors hidden sm:block">
                  View all
                </button>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {category.items.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
