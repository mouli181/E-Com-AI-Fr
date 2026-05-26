import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Package, Facebook, Twitter, Instagram, Youtube, MapPin, Phone, Mail, ArrowUp } from 'lucide-react';
import toast from 'react-hot-toast';

const Footer = () => {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) {
      toast.error('Please enter your email address.');
      return;
    }
    toast.success(`Successfully subscribed ${email} to our newsletter!`);
    setEmail('');
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };
  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Top Section - Newsletter & Features */}
      <div className="border-b border-gray-800">
        <div className="container mx-auto px-4 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold text-white mb-2 font-display">Join our newsletter</h3>
              <p className="text-gray-400 mb-6 lg:mb-0">Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.</p>
            </div>
            <form onSubmit={handleSubscribe} className="flex w-full max-w-md lg:ml-auto">
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email" 
                className="w-full bg-gray-800 border-none rounded-l-lg px-4 py-3 text-white focus:ring-2 focus:ring-indigo-500 outline-none"
              />
              <button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-3 rounded-r-lg transition-colors shadow-lg">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand Info */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-6 text-white hover:text-indigo-400 transition-colors inline-flex">
              <Package className="h-8 w-8 text-indigo-500" />
              <span className="font-bold text-2xl tracking-tight font-display">E-Shop Enterprise</span>
            </Link>
            <p className="text-gray-400 mb-8 max-w-sm leading-relaxed">
              We provide the highest quality products carefully curated for your modern lifestyle. Quality and customer satisfaction are our top priorities.
            </p>
            
            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-indigo-500 flex-shrink-0 mt-0.5" />
                <span>123 Innovation Drive, Tech District<br/>San Francisco, CA 94103</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-indigo-500 flex-shrink-0" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-indigo-500 flex-shrink-0" />
                <span>support@eshop.com</span>
              </div>
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h4 className="text-white font-bold mb-6 font-display">Shop</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="/#cat-1" className="hover:text-indigo-400 transition-colors">Tech & Gadgets</a></li>
              <li><a href="/#cat-2" className="hover:text-indigo-400 transition-colors">Fashion & Apparel</a></li>
              <li><a href="/#cat-3" className="hover:text-indigo-400 transition-colors">Home & Living</a></li>
              <li><a href="/#cat-4" className="hover:text-indigo-400 transition-colors">Footwear</a></li>
              <li><a href="/#cat-5" className="hover:text-indigo-400 transition-colors">Sports & Outdoors</a></li>
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="text-white font-bold mb-6 font-display">Support</h4>
            <ul className="space-y-4 text-sm">
              <li><button onClick={() => toast('Help Center is coming soon!', { icon: '🛠️' })} className="hover:text-indigo-400 transition-colors">Help Center</button></li>
              <li><button onClick={() => toast('Order Status tracking will be available next week.', { icon: '📦' })} className="hover:text-indigo-400 transition-colors">Order Status</button></li>
              <li><button onClick={() => toast('Returns & Exchanges policy is being updated.', { icon: '🔄' })} className="hover:text-indigo-400 transition-colors">Returns & Exchanges</button></li>
              <li><button onClick={() => toast('We offer free global shipping!', { icon: '🌍' })} className="hover:text-indigo-400 transition-colors">Shipping Info</button></li>
              <li><button onClick={() => toast('Contact us at support@eshop.com', { icon: '📧' })} className="hover:text-indigo-400 transition-colors">Contact Us</button></li>
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-white font-bold mb-6 font-display">Company</h4>
            <ul className="space-y-4 text-sm">
              <li><button onClick={() => toast('About Us page is under construction.', { icon: '🏗️' })} className="hover:text-indigo-400 transition-colors">About Us</button></li>
              <li><button onClick={() => toast('We are currently not hiring.', { icon: '💼' })} className="hover:text-indigo-400 transition-colors">Careers</button></li>
              <li><button onClick={() => toast('No press releases at the moment.', { icon: '📰' })} className="hover:text-indigo-400 transition-colors">Press</button></li>
              <li><button onClick={() => toast('Privacy Policy is being reviewed by legal.', { icon: '🔒' })} className="hover:text-indigo-400 transition-colors">Privacy Policy</button></li>
              <li><button onClick={() => toast('Terms of Service are being updated.', { icon: '⚖️' })} className="hover:text-indigo-400 transition-colors">Terms of Service</button></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-gray-950 py-6 border-t border-gray-800">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} E-Shop Enterprise. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <button 
              onClick={scrollToTop}
              className="bg-gray-800 hover:bg-indigo-600 text-gray-300 hover:text-white p-2 rounded-full transition-all group flex items-center justify-center mr-4 shadow-sm"
              title="Back to top"
            >
              <ArrowUp className="h-5 w-5 group-hover:-translate-y-1 transition-transform" />
            </button>
            <div className="flex space-x-6">
            <a href="#" className="text-gray-500 hover:text-white transition-colors">
              <span className="sr-only">Facebook</span>
              <Facebook className="h-5 w-5" />
            </a>
            <a href="#" className="text-gray-500 hover:text-white transition-colors">
              <span className="sr-only">Instagram</span>
              <Instagram className="h-5 w-5" />
            </a>
            <a href="#" className="text-gray-500 hover:text-white transition-colors">
              <span className="sr-only">Twitter</span>
              <Twitter className="h-5 w-5" />
            </a>
            <a href="#" className="text-gray-500 hover:text-white transition-colors">
              <span className="sr-only">YouTube</span>
              <Youtube className="h-5 w-5" />
            </a>
          </div>
        </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
