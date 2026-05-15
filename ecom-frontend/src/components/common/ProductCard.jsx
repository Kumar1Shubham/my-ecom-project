import React from 'react';
import { addToCart } from '../../api/cartApi';
import { useCart } from '../../context/CartContext';
import toast from 'react-hot-toast';

const ProductCard = ({ product }) => {
    const { refreshCart } = useCart();

    const handleAddToCart = async () => {
        try {
            await addToCart(product.id, 1);
            await refreshCart(); 
            
            toast.success(`${product.name} added to cart!`, {
                style: {
                    border: '1px solid #10B981',
                    padding: '16px',
                    color: '#065F46',
                },
                iconTheme: {
                    primary: '#10B981',
                    secondary: '#FFFAEE',
                },
            });

        } catch (err) {
            console.error("Cart Error:", err);
            toast.error("Please login to add items to cart");
        }
    };

    return (
        <div className="bg-white border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow p-4 flex flex-col h-full">
            {/* Displaying Image from Backend URL */}
            <div className="h-48 w-full mb-4 flex items-center justify-center bg-gray-50 rounded-md overflow-hidden">
                {product.imageUrl ? (
                    <img 
                        src={product.imageUrl} 
                        alt={product.name}
                        className="w-full h-full object-contain hover:scale-105 transition-transform duration-300"
                        // Fallback in case the manual path is typed wrong in the Admin panel
                        onError={(e) => {
                            e.target.onerror = null; 
                            e.target.src = "https://via.placeholder.com/200?text=Image+Not+Found";
                        }}
                    />
                ) : (
                    <div className="text-gray-400 text-xs flex flex-col items-center">
                        <span className="text-2xl mb-1">🖼️</span>
                        No Image Available
                    </div>
                )}
            </div>

            {/* Product Details */}
            <div className="space-y-2 flex-grow">
                <div className="flex justify-between items-start">
                    <h3 className="text-lg font-bold text-gray-800 line-clamp-1">{product.name}</h3>
                    <span className="text-[10px] bg-blue-50 text-blue-600 px-2 py-1 rounded font-bold uppercase">
                        {product.category?.name || 'General'}
                    </span>
                </div>
                
                <p className="text-xl font-black text-gray-900">₹{product.price}</p>
                
                <button 
                    onClick={handleAddToCart}
                    className="mt-auto w-full bg-blue-600 text-white py-2.5 rounded-md font-bold hover:bg-blue-700 active:scale-95 transition-all shadow-sm flex items-center justify-center gap-2"
                >
                    <span className="text-lg">🛒</span> Add to Cart
                </button>
            </div>
        </div>
    );
};

export default ProductCard;