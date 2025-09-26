import { Link } from 'react-router-dom';
import { useState } from 'react';

function StickyNavbar() {

  const token = localStorage.getItem('token')
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // In a real app, this would come from your cart context/state
  const cartItemCount = 3;

  return (
    <nav className="bg-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <span className="text-2xl font-bold text-blue-600">SupplementShop</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-blue-600 transition duration-300">Home</Link>
            <Link to="/products" className="text-gray-700 hover:text-blue-600 transition duration-300">Products</Link>
            <Link to="/about" className="text-gray-700 hover:text-blue-600 transition duration-300">About</Link>
            <Link to="/contact" className="text-gray-700 hover:text-blue-600 transition duration-300">Contact</Link>

            <div className="flex items-center space-x-4">
              {token ?
              //  <Link to="/login" className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition duration-300">Logout</Link>
              null
               :
               <Link to="/login" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition duration-300">Login</Link>
              }
             
              <Link
                to="/add-product"
                className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition duration-300 ml-4"
              >
                Add Product
              </Link>
              {/* Cart Icon */}
              <button
                onClick={() => setIsCartOpen(!isCartOpen)}
                className="relative text-gray-700 hover:text-blue-600 transition duration-300"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path>
                </svg>
                {cartItemCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                    {cartItemCount}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsCartOpen(!isCartOpen)}
              className="relative mr-4 text-gray-700"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path>
              </svg>
              {cartItemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {cartItemCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 focus:outline-none"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white pb-4 px-4">
          <Link to="/" className="block py-2 text-gray-700 hover:text-blue-600 transition duration-300">Home</Link>
          <Link to="/products" className="block py-2 text-gray-700 hover:text-blue-600 transition duration-300">Products</Link>
          <Link to="/about" className="block py-2 text-gray-700 hover:text-blue-600 transition duration-300">About</Link>
          <Link to="/contact" className="block py-2 text-gray-700 hover:text-blue-600 transition duration-300">Contact</Link>
          <div className="pt-2 border-t border-gray-200 mt-2">
            <Link to="/login" className="block py-2 text-gray-700 hover:text-blue-600 transition duration-300">Login</Link>
            <Link to="/register" className="block py-2 text-blue-600">Register</Link>
            <Link
              to="/add-product"
              className="block py-2 text-green-600 hover:text-green-700"
              onClick={() => setIsMenuOpen(false)}
            >
              Add Product
            </Link>
          </div>
        </div>
      )}

      {/* Cart Dropdown */}
      {isCartOpen && (
        <div className="absolute right-4 mt-2 w-72 bg-white rounded-md shadow-lg z-10">
          <div className="p-4 border-b">
            <h3 className="font-semibold">Your Cart ({cartItemCount})</h3>
          </div>
          <div className="p-4">
            {cartItemCount === 0 ? (
              <p className="text-gray-600">Your cart is empty</p>
            ) : (
              <div>
                {/* Sample cart items */}
                <div className="flex justify-between items-center py-2">
                  <div className="flex items-center">
                    <img src="https://via.placeholder.com/50x50?text=Whey" alt="Product" className="w-10 h-10 rounded mr-2" />
                    <div>
                      <p className="text-sm">Whey Protein</p>
                      <p className="text-xs text-gray-500">1 x ₹3999</p>
                    </div>
                  </div>
                  <button className="text-red-500 hover:text-red-700">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                    </svg>
                  </button>
                </div>
                <div className="border-t border-gray-200 mt-2 pt-2">
                  <div className="flex justify-between mb-2">
                    <span>Subtotal:</span>
                    <span>₹3999</span>
                  </div>
                  <Link
                    to="/cart"
                    className="block w-full bg-blue-600 text-white text-center py-2 rounded hover:bg-blue-700 transition duration-300"
                    onClick={() => setIsCartOpen(false)}
                  >
                    View Cart
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default StickyNavbar;