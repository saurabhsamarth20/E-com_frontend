import axios from 'axios';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { baseUrl } from '../../Api/baseurl';

const ProductDetail = () => {


  const { id } = useParams();
  const token = localStorage.getItem('token')
  const [quantity, setQuantity] = useState(1);
  const [product,setProductDetails] = useState()

  console.log("product",product)

  // In a real app, you would fetch this data based on the ID
  // const product = {
  //   id: 1,
  //   name: 'Premium Whey Protein',
  //   price: 49.99,
  //   description: 'Our premium whey protein isolate provides 25g of high-quality protein per serving with minimal fat and lactose. Perfect for post-workout recovery or as a meal replacement.',
  //   image: 'https://via.placeholder.com/600x400?text=Whey+Protein',
  //   category: 'Protein',
  //   rating: 4.8,
  //   reviews: 124,
  //   ingredients: 'Whey Protein Isolate, Natural Flavors, Sunflower Lecithin, Stevia',
  //   servings: 30,
  //   flavor: 'Chocolate',
  //   benefits: [
  //     'Supports muscle growth and recovery',
  //     'High protein content with low carbs and fat',
  //     'Quick and easy to mix',
  //     'Great taste with no artificial sweeteners'
  //   ]
  // };


   useEffect(() => {
      const getProductData =async ()=>{
        try{
          const response = await axios.get(`${baseUrl}/product_details/${id}`,{
            headers :{ authorization: token },
         })
           const data = response.data
           console.log(response)
          if(data.status == true){
              setProductDetails(data.product)
          }
        }
        catch(error){
           console.log(error.message)
        }
      }       
      getProductData()
    }, [])


  const handleQuantityChange = (e) => {
    const value = parseInt(e.target.value);
    if (value > 0) {
      setQuantity(value);
    }
  };

  const handleAddToCart = () => {
    // Add to cart logic here
    console.log(`Added ${quantity} ${product.name} to cart`);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="md:flex">
            {/* Product Image */}
            <div className="md:w-1/2 p-4">
              <img src={null} alt={product?.brand_name} className="w-full rounded-lg" />
            </div>

            {/* Product Info */}
            <div className="md:w-1/2 p-6">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-xs font-semibold text-blue-600 bg-blue-100 px-2 py-1 rounded">{product?.category}</span>
                  <h1 className="text-2xl font-bold mt-2">{product?.brand_name}</h1>
                  <div className="flex items-center mt-2">
                    <div className="flex text-yellow-400">
                      {[...Array(5)]?.map((_, i) => (
                        <svg key={i} className={`w-5 h-5 ${i < Math.floor(product?.rating) ? 'fill-current' : 'stroke-current fill-none'}`} viewBox="0 0 24 24">
                          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                        </svg>
                      ))}
                    </div>
                    <span className="text-gray-600 ml-2">{product?.rating} ({product?.reviews} reviews)</span>
                  </div>
                </div>
                <span className="text-2xl font-bold text-blue-600">₹{product?.price.toFixed(2)}</span>
              </div>

              <div className="mt-6">
                <h2 className="text-lg font-semibold">Description</h2>
                <p className="mt-2 text-gray-600">{product?.description}</p>
              </div>

              <div className="mt-6">
                <h2 className="text-lg font-semibold">Key Benefits</h2>
                <ul className="mt-2 list-disc list-inside text-gray-600">
                  {/* {product?.benefits.map((benefit, index) => (
                    <li key={index}>{benefit}</li>
                  ))} */}
                </ul>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4">
                <div>
                  <h3 className="text-sm font-medium text-gray-500">Flavor</h3>
                  <p className="mt-1 text-sm text-gray-900">{product?.flavour}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500">Servings</h3>
                  <p className="mt-1 text-sm text-gray-900">{30}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500">Ingredients</h3>
                  <p className="mt-1 text-sm text-gray-900">{product?.ingredients}</p>
                </div>
              </div>

              <div className="mt-8">
                <div className="flex items-center mb-4">
                  <label htmlFor="quantity" className="mr-3 text-sm font-medium">Quantity:</label>
                  <input
                    type="number"
                    id="quantity"
                    min="1"
                    value={quantity}
                    onChange={handleQuantityChange}
                    className="w-16 px-2 py-1 border border-gray-300 rounded text-center"
                  />
                </div>
                <button
                  onClick={handleAddToCart}
                  className="w-full bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition duration-300"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mt-12 bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold mb-6">Customer Reviews</h2>
          <div className="space-y-6">
            {/* Sample review - in a real app you would map through reviews */}
            <div className="border-b border-gray-200 pb-6">
              <div className="flex items-center mb-2">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className={`w-5 h-5 ${i < 5 ? 'fill-current' : 'stroke-current fill-none'}`} viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>
                <span className="ml-2 font-medium">John D.</span>
              </div>
              <h3 className="font-semibold">Great product!</h3>
              <p className="text-gray-600 mt-1">This protein mixes really well and tastes amazing. I've noticed significant muscle gains since I started using it.</p>
              <p className="text-sm text-gray-500 mt-2">Posted on January 15, 2023</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;