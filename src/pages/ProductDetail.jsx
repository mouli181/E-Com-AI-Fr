import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { CartContext } from '../context/CartContext';
import { ShoppingCart, ArrowLeft, Star, Truck, ShieldCheck, ArrowRight } from 'lucide-react';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [sizeError, setSizeError] = useState(false);

  const [activeImage, setActiveImage] = useState(0);
  const [activeTab, setActiveTab] = useState('description');

  const [reviews, setReviews] = useState([]);
  const [newReview, setNewReview] = useState({ rating: 5, comment: '', reviewerName: '' });
  const [submittingReview, setSubmittingReview] = useState(false);

  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo(0, 0);
    
    const fetchProductAndReviews = async () => {
      try {
        const [productRes, reviewsRes] = await Promise.all([
          api.get(`/products/${id}`),
          api.get(`/reviews/product/${id}`)
        ]);
        setProduct(productRes.data);
        setReviews(reviewsRes.data);
      } catch (err) {
        setError('Product not found.');
      } finally {
        setLoading(false);
      }
    };
    fetchProductAndReviews();
  }, [id]);

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    setSubmittingReview(true);
    try {
      const response = await api.post('/reviews', {
        ...newReview,
        productId: product.id
      });
      setReviews([response.data, ...reviews]);
      setNewReview({ rating: 5, comment: '', reviewerName: '' });
    } catch (err) {
      console.error('Failed to submit review');
    } finally {
      setSubmittingReview(false);
    }
  };

  // Handle add to cart logic (kept same as before)
  const handleAddToCart = () => {
    if (product.sizes && product.sizes.length > 0 && !selectedSize) {
      setSizeError(true);
      return;
    }
    const itemToAdd = {
      ...product,
      cartItemId: `${product.id}-${selectedSize || 'nosize'}`,
      selectedSize: selectedSize || null,
      quantity: quantity
    };
    addToCart(itemToAdd, quantity, selectedSize);
    navigate('/cart');
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[80vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">{error}</h2>
        <button onClick={() => navigate('/')} className="text-indigo-600 font-semibold hover:underline flex items-center justify-center gap-2 mx-auto">
          <ArrowLeft className="h-4 w-4" /> Back to Catalog
        </button>
      </div>
    );
  }

  const hasSizes = product.sizes && product.sizes.length > 0;
  
  // Generate related images by creating dynamic close-ups of the exact same product using Unsplash Imgix parameters
  const baseUrl = product.imageUrl ? product.imageUrl.split('?')[0] : '';
  const galleryImages = baseUrl ? [
    product.imageUrl,
    `${baseUrl}?w=800&h=800&fit=crop&crop=bottom&q=80`,
    `${baseUrl}?w=800&h=800&fit=crop&crop=left&q=80`,
    `${baseUrl}?w=800&h=800&fit=crop&crop=right&q=80`
  ] : [];

  return (
    <div className="bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <button 
          onClick={() => navigate(-1)} 
          className="text-gray-500 hover:text-indigo-600 font-medium flex items-center gap-2 mb-8 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" /> Back
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 mb-16">
          {/* Image Gallery */}
          <div className="flex flex-col gap-4">
            <div className="bg-gray-50 rounded-3xl overflow-hidden relative border border-gray-100 shadow-sm pt-[100%] lg:pt-0 lg:h-[500px]">
              {product.imageUrl ? (
                <img 
                  src={galleryImages[activeImage]} 
                  alt={product.name} 
                  className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center text-gray-400">No Image Available</div>
              )}
            </div>
            
            {/* Thumbnails */}
            {product.imageUrl && (
              <div className="grid grid-cols-4 gap-4">
                {galleryImages.map((img, idx) => (
                  <button 
                    key={idx} 
                    onClick={() => setActiveImage(idx)}
                    className={`relative pt-[100%] rounded-xl overflow-hidden border-2 transition-all ${activeImage === idx ? 'border-indigo-600 shadow-md' : 'border-transparent hover:border-gray-300'}`}
                  >
                    <img src={img} alt={`Thumbnail ${idx}`} className="absolute inset-0 w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            <div className="mb-2 text-sm font-bold text-indigo-600 uppercase tracking-widest">
              {product.category?.name || 'Category'}
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 tracking-tight font-display mb-4">
              {product.name}
            </h1>
            
            <div className="flex items-center gap-4 mb-6">
              <span className="text-3xl font-bold text-gray-900">${product.price.toFixed(2)}</span>
              {product.stock > 0 ? (
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">In Stock</span>
              ) : (
                <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-semibold">Out of Stock</span>
              )}
            </div>

            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              {product.description}
            </p>

            {/* Size Selector */}
            {hasSizes && (
              <div className="mb-8 border-t border-gray-100 pt-8">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider">Select Size</h3>
                  {sizeError && <span className="text-red-600 text-sm font-semibold animate-pulse">Please select a size</span>}
                </div>
                <div className="flex flex-wrap gap-3">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => {
                        setSelectedSize(size);
                        setSizeError(false);
                      }}
                      className={`h-12 min-w-[3rem] px-4 rounded-xl border-2 font-semibold transition-all ${
                        selectedSize === size 
                          ? 'border-indigo-600 bg-indigo-600 text-white shadow-md' 
                          : 'border-gray-200 text-gray-900 hover:border-indigo-600 hover:text-indigo-600'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Add to Cart Actions */}
            <div className="mt-auto pt-8 border-t border-gray-100">
              <div className="flex gap-4 mb-6">
                <div className="flex items-center border-2 border-gray-200 rounded-xl bg-gray-50 overflow-hidden w-32">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-12 flex items-center justify-center text-gray-600 hover:bg-gray-200 hover:text-gray-900 transition-colors"
                  >
                    -
                  </button>
                  <input 
                    type="number" 
                    value={quantity}
                    readOnly
                    className="w-12 h-12 text-center bg-transparent border-none font-semibold text-gray-900 focus:ring-0"
                  />
                  <button 
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    className="w-10 h-12 flex items-center justify-center text-gray-600 hover:bg-gray-200 hover:text-gray-900 transition-colors"
                    disabled={quantity >= product.stock}
                  >
                    +
                  </button>
                </div>
                
                <button
                  onClick={handleAddToCart}
                  disabled={product.stock === 0}
                  className="flex-grow bg-indigo-600 hover:bg-indigo-700 text-white font-bold h-12 rounded-xl flex items-center justify-center gap-2 transition-colors disabled:opacity-50 shadow-md"
                >
                  <ShoppingCart className="h-5 w-5" />
                  {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                </button>
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <Truck className="h-5 w-5 text-indigo-500" />
                  <span>Free shipping & returns</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-5 w-5 text-indigo-500" />
                  <span>Secure checkout</span>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Extra Content Tabs */}
        <div className="mt-16 pt-16 border-t border-gray-100">
          <div className="flex flex-wrap gap-8 mb-8 border-b border-gray-200">
            {['description', 'specifications', 'reviews'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-4 text-lg font-bold uppercase tracking-wider transition-colors relative ${
                  activeTab === tab ? 'text-indigo-600' : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                {tab}
                {activeTab === tab && (
                  <span className="absolute bottom-0 left-0 w-full h-1 bg-indigo-600 rounded-t-lg"></span>
                )}
              </button>
            ))}
          </div>

          <div className="min-h-[200px]">
            {activeTab === 'description' && (
              <div className="prose max-w-none text-gray-600 leading-relaxed text-lg">
                <p className="mb-4">
                  Experience the ultimate in quality and design with our {product.name}. 
                  Carefully crafted to meet the highest standards, this piece combines 
                  functionality with aesthetic brilliance. 
                </p>
                <p>
                  Whether you're purchasing it for yourself or as a gift, you'll appreciate 
                  the attention to detail and the premium materials used in its construction. 
                  {product.description} Elevate your everyday experience with this exceptional product.
                </p>
              </div>
            )}
            
            {activeTab === 'specifications' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="border border-gray-100 rounded-xl p-6 bg-gray-50 text-gray-700">
                  <h4 className="font-bold text-gray-900 mb-2">Material</h4>
                  <p>Premium grade materials, sustainably sourced.</p>
                </div>
                <div className="border border-gray-100 rounded-xl p-6 bg-gray-50 text-gray-700">
                  <h4 className="font-bold text-gray-900 mb-2">Care Instructions</h4>
                  <p>Handle with care. Follow standard maintenance guidelines for longevity.</p>
                </div>
                <div className="border border-gray-100 rounded-xl p-6 bg-gray-50 text-gray-700">
                  <h4 className="font-bold text-gray-900 mb-2">Dimensions / Fit</h4>
                  <p>True to standard sizing and specifications.</p>
                </div>
                <div className="border border-gray-100 rounded-xl p-6 bg-gray-50 text-gray-700">
                  <h4 className="font-bold text-gray-900 mb-2">Warranty</h4>
                  <p>1-Year limited manufacturer warranty included.</p>
                </div>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="flex flex-col gap-8">
                {/* Average Rating Header */}
                <div className="flex items-center gap-4 border-b border-gray-100 pb-8">
                  <div className="text-5xl font-bold text-gray-900">
                    {reviews.length > 0 
                      ? (reviews.reduce((acc, curr) => acc + curr.rating, 0) / reviews.length).toFixed(1) 
                      : '0.0'}
                  </div>
                  <div className="flex flex-col">
                    <div className="flex text-yellow-400 mb-1">
                      {[1, 2, 3, 4, 5].map(star => (
                        <Star 
                          key={star} 
                          className={`h-5 w-5 ${reviews.length > 0 && star <= Math.round(reviews.reduce((acc, curr) => acc + curr.rating, 0) / reviews.length) ? 'fill-current' : 'fill-current text-gray-200'}`} 
                        />
                      ))}
                    </div>
                    <span className="text-gray-500">Based on {reviews.length} reviews</span>
                  </div>
                </div>

                {/* Submit Review Form */}
                <form onSubmit={handleReviewSubmit} className="bg-gray-50 p-6 rounded-2xl border border-gray-100 mb-4">
                  <h4 className="font-bold text-gray-900 mb-4">Write a Review</h4>
                  <div className="mb-4">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Rating</label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map(star => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setNewReview({...newReview, rating: star})}
                          className="focus:outline-none"
                        >
                          <Star className={`h-8 w-8 ${star <= newReview.rating ? 'fill-current text-yellow-400' : 'text-gray-300'}`} />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="mb-4">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Your Name</label>
                    <input 
                      required 
                      type="text" 
                      value={newReview.reviewerName}
                      onChange={(e) => setNewReview({...newReview, reviewerName: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500" 
                      placeholder="Jane Doe" 
                    />
                  </div>
                  <div className="mb-4">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Comment</label>
                    <textarea 
                      required 
                      rows="3" 
                      value={newReview.comment}
                      onChange={(e) => setNewReview({...newReview, comment: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500" 
                      placeholder="What did you like or dislike?"
                    ></textarea>
                  </div>
                  <button 
                    type="submit" 
                    disabled={submittingReview}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-6 py-2 rounded-lg transition-colors disabled:opacity-50"
                  >
                    {submittingReview ? 'Submitting...' : 'Submit Review'}
                  </button>
                </form>

                {/* Reviews List */}
                <div className="space-y-6">
                  {reviews.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      <p>No written reviews yet. Be the first to review!</p>
                    </div>
                  ) : (
                    reviews.map(review => (
                      <div key={review.id} className="border-b border-gray-100 pb-6 last:border-0">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <span className="font-bold text-gray-900">{review.reviewerName}</span>
                            <span className="text-sm text-gray-500 ml-4">
                              {new Date(review.createdAt).toLocaleDateString()}
                            </span>
                          </div>
                          <div className="flex text-yellow-400">
                            {[1, 2, 3, 4, 5].map(star => (
                              <Star key={star} className={`h-4 w-4 ${star <= review.rating ? 'fill-current' : 'fill-current text-gray-200'}`} />
                            ))}
                          </div>
                        </div>
                        <p className="text-gray-600">{review.comment}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default ProductDetail;
