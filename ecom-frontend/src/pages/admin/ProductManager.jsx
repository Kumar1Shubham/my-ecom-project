import React, { useState } from "react";
import { addProduct, deleteProduct } from "../../api/productApi";
import toast from "react-hot-toast";

const ProductManager = ({ products, categories, refreshData }) => {
    const [newProduct, setNewProduct] = useState({
        name: "", price: "", categoryId: "", imageUrl: "/images/",
    });

    const handleAdd = async (e) => {
        e.preventDefault();
        const payload = {
            name: newProduct.name,
            price: parseFloat(newProduct.price),
            imageUrl: newProduct.imageUrl,
            category: { id: parseInt(newProduct.categoryId) },
            quantity: 1, weight: 0, description: ""
        };

        try {
            await addProduct(payload);
            toast.success("Product Added!");
            setNewProduct({ name: "", price: "", categoryId: "", imageUrl: "/images/" });
            refreshData();
        } catch (err) {
            toast.error("Failed to add product");
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Delete this product?")) {
            try {
                await deleteProduct(id);
                toast.success("Product removed");
                refreshData();
            } catch (err) {
                toast.error("Failed to delete product");
            }
        }
    };

    return (
        <div className="lg:col-span-2 space-y-6">
            <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
                <h2 className="text-xl font-semibold mb-4">Add New Product</h2>
                <form onSubmit={handleAdd} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <input type="text" placeholder="Name" className="border p-2 rounded" value={newProduct.name} onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })} required />
                        <input type="number" placeholder="Price" className="border p-2 rounded" value={newProduct.price} onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })} required />
                        <input type="text" placeholder="Path (/images/img.jpg)" className="border p-2 rounded font-mono text-sm" value={newProduct.imageUrl} onChange={(e) => setNewProduct({ ...newProduct, imageUrl: e.target.value })} required />
                        <select className="border p-2 rounded" value={newProduct.categoryId} onChange={(e) => setNewProduct({ ...newProduct, categoryId: e.target.value })} required>
                            <option value="">Select Category</option>
                            {categories.map((cat) => <option key={cat.id} value={cat.id}>{cat.name}</option>)}
                        </select>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 border rounded bg-gray-50 flex items-center justify-center overflow-hidden">
                            <img src={newProduct.imageUrl} alt="" className="object-contain w-full h-full" onError={(e) => e.target.src = "https://via.placeholder.com/50?text=?"} />
                        </div>
                        <button type="submit" className="flex-1 bg-green-600 text-white p-2 rounded font-bold hover:bg-green-700 transition-colors">Add Product</button>
                    </div>
                </form>
            </div>

            <div className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200">
                <table className="w-full text-left text-sm">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="p-3 border-b">Img</th>
                            <th className="p-3 border-b">Name</th>
                            <th className="p-3 border-b">Price</th>
                            <th className="p-3 border-b text-center">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map((prod) => (
                            <tr key={prod.id} className="hover:bg-gray-50">
                                <td className="p-3 border-b"><img src={prod.imageUrl} className="w-8 h-8 object-contain" /></td>
                                <td className="p-3 border-b font-medium">{prod.name}</td>
                                <td className="p-3 border-b">₹{prod.price}</td>
                                <td className="p-3 border-b text-center">
                                    <button onClick={() => handleDelete(prod.id)} className="text-red-600 hover:underline">Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ProductManager;