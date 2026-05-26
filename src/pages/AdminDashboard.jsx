import { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';
import { LayoutDashboard, ShoppingBag, Users, Settings, Tag } from 'lucide-react';
import api from '../services/api';

const AdminDashboard = () => {
  const { user } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState('products');
  const [stats, setStats] = useState({ products: 0, orders: 0, users: 0 });

  useEffect(() => {
    // Placeholder for actual stat fetching
    setStats({ products: 12, orders: 48, users: 156 });
  }, []);

  if (!user || !user.roles.includes('ROLE_ADMIN')) {
    return <Navigate to="/login" />;
  }

  const navItems = [
    { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
    { id: 'products', label: 'Products', icon: ShoppingBag },
    { id: 'categories', label: 'Categories', icon: Tag },
    { id: 'orders', label: 'Orders', icon: ShoppingBag },
    { id: 'customers', label: 'Customers', icon: Users },
  ];

  return (
    <div className="flex flex-col md:flex-row gap-6 min-h-[70vh]">
      {/* Admin Sidebar */}
      <div className="w-full md:w-64 bg-white rounded-xl shadow-sm border border-gray-100 flex-shrink-0">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-xl font-bold text-gray-900">Admin Panel</h2>
        </div>
        <div className="p-4 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${
                activeTab === item.id 
                  ? 'bg-indigo-50 text-indigo-700 font-semibold' 
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <item.icon className={`h-5 w-5 ${activeTab === item.id ? 'text-indigo-600' : 'text-gray-400'}`} />
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Admin Main Content */}
      <div className="flex-grow bg-white rounded-xl shadow-sm border border-gray-100 p-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 capitalize">{activeTab} Management</h1>
          <p className="text-gray-500 mt-1">Manage your {activeTab} and view analytics.</p>
        </div>

        {activeTab === 'dashboard' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-indigo-50 p-6 rounded-xl border border-indigo-100">
              <div className="text-indigo-600 mb-2"><ShoppingBag className="h-8 w-8" /></div>
              <div className="text-3xl font-bold text-gray-900">{stats.products}</div>
              <div className="text-gray-600 font-medium">Total Products</div>
            </div>
            <div className="bg-green-50 p-6 rounded-xl border border-green-100">
              <div className="text-green-600 mb-2"><ShoppingCart className="h-8 w-8" /></div>
              <div className="text-3xl font-bold text-gray-900">{stats.orders}</div>
              <div className="text-gray-600 font-medium">Total Orders</div>
            </div>
            <div className="bg-purple-50 p-6 rounded-xl border border-purple-100">
              <div className="text-purple-600 mb-2"><Users className="h-8 w-8" /></div>
              <div className="text-3xl font-bold text-gray-900">{stats.users}</div>
              <div className="text-gray-600 font-medium">Total Customers</div>
            </div>
          </div>
        )}

        {activeTab === 'products' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-gray-900">All Products</h3>
              <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium transition-colors text-sm">
                + Add Product
              </button>
            </div>
            
            <div className="bg-white border border-gray-100 rounded-xl overflow-hidden shadow-sm">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100 text-gray-500 text-sm">
                    <th className="p-4 font-semibold">Product</th>
                    <th className="p-4 font-semibold">Category</th>
                    <th className="p-4 font-semibold">Price</th>
                    <th className="p-4 font-semibold">Stock</th>
                    <th className="p-4 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {/* We would map through real products here. Mocking for UI demonstration */}
                  <tr className="hover:bg-gray-50 transition-colors">
                    <td className="p-4 flex items-center gap-3">
                      <div className="h-10 w-10 bg-gray-200 rounded-md overflow-hidden">
                        <img src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100&q=80" alt="Headphones" className="w-full h-full object-cover" />
                      </div>
                      <span className="font-medium text-gray-900">Pro Wireless Headphones</span>
                    </td>
                    <td className="p-4 text-gray-500">Tech & Gadgets</td>
                    <td className="p-4 text-gray-900 font-medium">$299.99</td>
                    <td className="p-4"><span className="bg-green-100 text-green-700 px-2 py-1 rounded-md text-xs font-bold">45</span></td>
                    <td className="p-4 text-right">
                      <button className="text-indigo-600 hover:text-indigo-900 mr-3 text-sm font-semibold">Edit</button>
                      <button className="text-red-600 hover:text-red-900 text-sm font-semibold">Delete</button>
                    </td>
                  </tr>
                  <tr className="hover:bg-gray-50 transition-colors">
                    <td className="p-4 flex items-center gap-3">
                      <div className="h-10 w-10 bg-gray-200 rounded-md overflow-hidden">
                        <img src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=100&q=80" alt="Phone" className="w-full h-full object-cover" />
                      </div>
                      <span className="font-medium text-gray-900">Smartphone X</span>
                    </td>
                    <td className="p-4 text-gray-500">Tech & Gadgets</td>
                    <td className="p-4 text-gray-900 font-medium">$999.00</td>
                    <td className="p-4"><span className="bg-green-100 text-green-700 px-2 py-1 rounded-md text-xs font-bold">120</span></td>
                    <td className="p-4 text-right">
                      <button className="text-indigo-600 hover:text-indigo-900 mr-3 text-sm font-semibold">Edit</button>
                      <button className="text-red-600 hover:text-red-900 text-sm font-semibold">Delete</button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {(activeTab === 'categories' || activeTab === 'orders' || activeTab === 'customers') && (
          <div className="text-center p-12 border-2 border-dashed border-gray-200 rounded-xl">
            <p className="text-gray-500 capitalize">{activeTab} management interface will go here.</p>
          </div>
        )}
      </div>
    </div>
  );
};

// Quick mock for shopping cart icon in dashboard stats
const ShoppingCart = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>
);

export default AdminDashboard;
