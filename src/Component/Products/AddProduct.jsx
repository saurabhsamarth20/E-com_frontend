import axios from 'axios';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Navigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const AddProductForm = () => {
    const product = {
        brand_name: '',
        category: '',
        price: '',
        quantity: '',
        description: '',
        flavour: '',
        image: null
    }
    const [productData, setProductData] = useState(product);
    const [previewImage, setPreviewImage] = useState(null);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    // Only allow numbers and decimal point for price
    const handlePriceChange = (e) => {
        const value = e.target.value.replace(/[^0-9.]/g, '');
        setProductData(prev => ({
            ...prev,
            price: value
        }));
    };

    // Only allow numbers for quantity
    const handleQuantityChange = (e) => {
        const value = e.target.value.replace(/\D/g, '');
        setProductData(prev => ({
            ...prev,
            quantity: value
        }));
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setProductData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setProductData(prev => ({ ...prev, image: file }));
            setPreviewImage(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true); // Start loader

        // Convert string values to numbers before submission
        const submissionData = {
            ...productData,
            price: parseFloat(productData.price) || 0,
            quantity: parseInt(productData.quantity) || 0
        };

        try {
            const response = await axios.post('http://localhost:4000/add-product',
                {
                    brand_name: submissionData.brand_name,
                    category: submissionData.category,
                    price: submissionData.price,
                    qauntity: submissionData.quantity,
                    description: submissionData.description,
                    flavour: submissionData.flavour
                },
                {
                    headers: {
                        'Content-Type': 'application/json',
                    },
                }
            );

            const res = response.data;
            console.log("response", res);

            if (res.status === true) {
                setProductData(product);
                toast.success(res.message);
                navigate('/product_list')
            } else {
                toast.error(res.message);
            }
        } catch (error) {
            toast.error(error.message || 'Something went wrong');
        } finally {
            setLoading(false);
        }
    };

    const categories = ['Protein', 'Creatine', 'Pre-Workout', 'BCAA', 'Glutamine', 'Vitamins', 'Other'];
    const flavours = ['Chocolate', 'Vanilla', 'Strawberry', 'Unflavored', 'Fruit Punch', 'Other'];

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="container mx-auto px-4 max-w-2xl">
                <div className="bg-white rounded-lg shadow-md p-6">
                    <h2 className="text-2xl font-bold mb-6">Add New Product</h2>

                    <form onSubmit={handleSubmit}>
                        {/* Brand Name */}
                        <div className="mb-4">
                            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="brand_name">
                                Brand Name
                            </label>
                            <input
                                type="text"
                                id="brand_name"
                                name="brand_name"
                                value={productData.brand_name}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                required
                            />
                        </div>

                        {/* Category */}
                        <div className="mb-4">
                            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="category">
                                Category
                            </label>
                            <select
                                id="category"
                                name="category"
                                value={productData.category}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                required
                            >
                                <option value="">Select a category</option>
                                {categories.map(category => (
                                    <option key={category} value={category}>{category}</option>
                                ))}
                            </select>
                        </div>

                        {/* Price and Quantity */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                            <div>
                                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="price">
                                    Price (₹)
                                </label>
                                <div className="relative">
                                    <span className="absolute left-3 top-2">₹</span>
                                    <input
                                        type="text"
                                        id="price"
                                        name="price"
                                        value={productData.price}
                                        onChange={handlePriceChange}
                                        className="w-full pl-8 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        required
                                        placeholder="0.00"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="quantity">
                                    Quantity
                                </label>
                                <input
                                    type="text"
                                    id="quantity"
                                    name="quantity"
                                    value={productData.quantity}
                                    onChange={handleQuantityChange}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    required
                                    placeholder="0"
                                />
                            </div>
                        </div>

                        {/* Flavour */}
                        <div className="mb-4">
                            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="flavour">
                                Flavour
                            </label>
                            <select
                                id="flavour"
                                name="flavour"
                                value={productData.flavour}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                required
                            >
                                <option value="">Select a flavour</option>
                                {flavours.map(flavour => (
                                    <option key={flavour} value={flavour}>{flavour}</option>
                                ))}
                            </select>
                        </div>

                        {/* Description */}
                        <div className="mb-4">
                            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="description">
                                Description
                            </label>
                            <textarea
                                id="description"
                                name="description"
                                rows="4"
                                value={productData.description}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                required
                            ></textarea>
                        </div>

                        {/* Image Upload */}
                        <div className="mb-6">
                            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="image">
                                Product Image
                            </label>
                            <input
                                type="file"
                                id="image"
                                name="image"
                                accept="image/*"
                                onChange={handleImageChange}
                                className="w-full text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                            {previewImage && (
                                <div className="mt-4">
                                    <p className="text-sm text-gray-600 mb-2">Image Preview:</p>
                                    <img src={previewImage} alt="Preview" className="h-40 object-contain rounded border border-gray-300" />
                                </div>
                            )}
                        </div>

                        {/* Submit Button */}
                        <div className="flex justify-end">
                            <button
                                type="submit"
                                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition duration-300"
                                disabled={loading}
                            >
                                {loading ? "Adding..." : "Add Product"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AddProductForm;