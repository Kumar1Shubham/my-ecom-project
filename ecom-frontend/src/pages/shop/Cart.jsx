import React from 'react';
import { useCart } from '../../context/CartContext';
import { removeFromCart } from '../../api/cartApi';
import toast from 'react-hot-toast';

const Cart = () => {
    const { cart, cartItems, refreshCart } = useCart();

    const handleRemove = async (productId) => {
        try {
            await removeFromCart(cart.id, productId);
            refreshCart();
            toast.error("Item removed from cart", {
                icon: '🗑️',
                style: {
                    borderRadius: '10px',
                    background: '#333',
                    color: '#fff',
                },
            });
        } catch (err) {
            toast.error("Failed to remove item");
        }
    };

    const total = cartItems.reduce((acc, item) => {
        const price = item.product?.price || 0;
        return acc + (price * item.quantity);
    }, 0);

    return (
        <div className="max-w-4xl mx-auto p-8">
            <h1 className="text-3xl font-bold mb-6">Your Shopping Cart</h1>
            
            {!cartItems || cartItems.length === 0 ? (
                <div className="bg-white p-10 text-center rounded-lg shadow">
                    <p className="text-gray-500">Your cart is empty.</p>
                </div>
            ) : (
                <div className="space-y-4">
                    {cartItems.map(item => (
                        <div 
                            key={`${cart?.id}-${item.product?.id}`} 
                            className="flex justify-between items-center bg-white p-4 shadow rounded hover:shadow-md transition-shadow"
                        >
                            <div className="flex items-center gap-4">
                                {/* DISPLAY PRODUCT IMAGE */}
                                <div className="w-20 h-20 bg-gray-50 rounded flex items-center justify-center overflow-hidden border">
                                    {item.product?.imageUrl ? (
                                        <img 
                                            src={item.product.imageUrl} 
                                            alt={item.product.name} 
                                            className="w-full h-full object-contain"
                                            onError={(e) => {
                                                e.target.src = "https://via.placeholder.com/80?text=No+Img";
                                            }}
                                        />
                                    ) : (
                                        <div className="text-[10px] text-gray-400 uppercase">No Image</div>
                                    )}
                                </div>

                                <div>
                                    <h2 className="font-bold text-gray-800 text-lg">
                                        {item.product?.name || "Unknown Product"}
                                    </h2>
                                    <p className="text-sm text-gray-500 font-medium">
                                        Qty: {item.quantity} x ₹{item.product?.price || 0}
                                    </p>
                                </div>
                            </div>
                            
                            <div className="flex items-center gap-6">
                                <span className="font-bold text-blue-600 text-xl">
                                    ₹{(item.product?.price || 0) * item.quantity}
                                </span>
                                <button 
                                    onClick={() => handleRemove(item.product?.id)} 
                                    className="text-red-500 hover:text-red-700 font-medium transition-colors"
                                >
                                    Remove
                                </button>
                            </div>
                        </div>
                    ))}
                    
                    <div className="bg-white p-6 rounded-lg shadow-md mt-6">
                        <div className="flex justify-between items-center text-2xl font-bold border-b pb-4">
                            <span className="text-gray-700">Total Amount:</span>
                            <span className="text-green-600">₹{total}</span>
                        </div>
                        <button className="w-full mt-6 bg-blue-600 text-white py-4 rounded-lg font-bold hover:bg-blue-700 transition-all shadow-lg active:scale-95">
                            Proceed to Checkout
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Cart;