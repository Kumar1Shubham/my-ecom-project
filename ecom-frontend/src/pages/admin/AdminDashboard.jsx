import React, { useState, useEffect } from "react";
import { getAllProducts } from "../../api/productApi";
import { getAllCategories } from "../../api/categoryApi";
import CategoryManager from "./CategoryManager";
import ProductManager from "./ProductManager";
import toast from "react-hot-toast";

const AdminDashboard = () => {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);

    useEffect(() => { loadData(); }, []);

    const loadData = async () => {
        try {
            const [prodRes, catRes] = await Promise.all([getAllProducts(), getAllCategories()]);
            setProducts(prodRes.data);
            setCategories(catRes.data);
        } catch (err) {
            toast.error("Failed to load dashboard data");
        }
    };

    return (
        <div className="p-8 max-w-6xl mx-auto space-y-10">
            <h1 className="text-3xl font-bold text-red-600 border-b pb-2">Admin Control Panel</h1>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <CategoryManager 
                    categories={categories} 
                    refreshData={loadData} 
                />
                <ProductManager 
                    products={products} 
                    categories={categories} 
                    refreshData={loadData} 
                />
            </div>
        </div>
    );
};

export default AdminDashboard;