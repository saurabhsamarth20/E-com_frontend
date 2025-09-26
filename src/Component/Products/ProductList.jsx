import axios from 'axios';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { baseUrl } from '../../Api/baseurl';

const ProductList = () => {
  // const products = [
  //   { id: 1, name: 'Whey Protein', price: 49.99, category: 'Protein', image: 'https://via.placeholder.com/300x200?text=Whey+Protein' },
  //   { id: 2, name: 'Creatine Monohydrate', price: 24.99, category: 'Performance', image: 'https://via.placeholder.com/300x200?text=Creatine' },
  //   { id: 3, name: 'L-Glutamine', price: 19.99, category: 'Recovery', image: 'https://via.placeholder.com/300x200?text=Glutamine' },
  //   { id: 4, name: 'BCAA Powder', price: 29.99, category: 'Recovery', image: 'https://via.placeholder.com/300x200?text=BCAA' },
  //   { id: 5, name: 'Pre-Workout', price: 34.99, category: 'Performance', image: 'https://via.placeholder.com/300x200?text=Pre-Workout' },
  //   { id: 6, name: 'Casein Protein', price: 54.99, category: 'Protein', image: 'https://via.placeholder.com/300x200?text=Casein' },
  // ];

  const token = localStorage.getItem('token')
  const [products,setProduct] = useState([])
   const [selectedCategory, setSelectedCategory] = useState('All');


  const categories = ['All', 'Protein', 'Performance', 'Recovery'];
  // const filteredProducts = selectedCategory === 'All' 
  //   ? products 
  //   : products.filter(product => product.category === selectedCategory);


    useEffect(() => {
      const getProductData =async ()=>{
        try{
          const response = await axios.get(`${baseUrl}/getProducts`,{
            headers :{ authorization: token },
        })
          const data = response.data
          if(data.status == true){
              setProduct(data.product)
          }
        }
        catch(error){
           console.log(error.message)
        }
      }       

      getProductData()
    }, [])
    


  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8">Our Products</h1>
        
        {/* Category Filter */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-2">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full ${selectedCategory === category ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 border border-gray-300'}`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map(product => (
            <div key={product._id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition duration-300">
              <Link to={`/product_details/${product._id}`}>
                <img src={product.image} alt={product.name} className="w-full h-48 object-cover" />
                <div className="p-4">
                  <span className="text-xs font-semibold text-blue-600 bg-blue-100 px-2 py-1 rounded">{product.category}</span>
                  <h3 className="text-lg font-semibold mt-2">{product.brand_name}</h3>
                  <div className="mt-3 flex justify-between items-center">
                    <span className="text-lg font-bold">₹{product.price.toFixed(2)}</span>
                    <button className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 transition duration-300">
                      Add to Cart
                    </button>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductList;