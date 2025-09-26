import React from 'react'
import {
  Typography,
  Card,
} from "@material-tailwind/react";
import { Link } from 'react-router-dom';

function HomePage() {

   const featuredProducts = [
    {
      id: 1,
      name: 'Whey Protein',
      price: 49.99,
      image: 'https://via.placeholder.com/300x200?text=Whey+Protein'
    },
    {
      id: 2,
      name: 'Creatine Monohydrate',
      price: 24.99,
      image: 'https://via.placeholder.com/300x200?text=Creatine'
    },
    {
      id: 3,
      name: 'L-Glutamine',
      price: 19.99,
      image: 'https://via.placeholder.com/300x200?text=Glutamine'
    }
  ];


  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-blue-500/90 to-purple-600/90 text-white py-32">
  {/* Background Image */}
  <div className="absolute inset-0 z-0">
    <img 
      src="https://thumbs.dreamstime.com/b/gnc-supplement-store-modern-sports-nutrition-vibrant-shop-interior-contemporary-features-neatly-arranged-shelves-filled-372237848.jpg" 
      alt="Supplement Store" 
      className="w-full h-full object-cover"
    />
    <div className="absolute inset-0 bg-black/50"></div> {/* Dark overlay for better text contrast */}
  </div>
  
  {/* Content */}
  <div className="container mx-auto px-4 text-center relative z-10">
    <h1 className="text-4xl md:text-5xl font-bold mb-4 drop-shadow-lg">Premium Supplements for Peak Performance</h1>
    <p className="text-xl mb-8 drop-shadow-md">Fuel your fitness journey with our high-quality products</p>
    <Link 
      to="/products_list" 
      className="inline-block bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition duration-300 shadow-lg hover:shadow-xl"
    >
      Shop Now
    </Link>
  </div>
</div>

      {/* Featured Products */}
      <div className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Featured Products</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredProducts.map(product => (
            <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition duration-300">
              <img src={product.image} alt={product.name} className="w-full h-48 object-cover" />
              <div className="p-4">
                <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
                <p className="text-gray-600 mb-4">${product.price.toFixed(2)}</p>
                <Link to={`/product_details/${product.id}`} className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition duration-300">
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Benefits Section */}
      <div className="bg-gray-100 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Premium Quality</h3>
              <p className="text-gray-600">Only the highest quality ingredients sourced from trusted suppliers</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Fast Shipping</h3>
              <p className="text-gray-600">Get your supplements quickly with our reliable shipping</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"></path>
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Secure Payments</h3>
              <p className="text-gray-600">Your transactions are always safe and secure</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HomePage