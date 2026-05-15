import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom'; // 1. Import useLocation
import { getAllProducts } from '../../api/productApi';
import { getAllCategories } from '../../api/categoryApi';
import ProductCard from '../../components/common/ProductCard';
import CategorySidebar from './CategorySidebar'; 
import AdSidebar from './AdSidebar';            

const ProductList = () => {
    const [allProducts, setAllProducts] = useState([]); // Store master list
    const [filteredProducts, setFilteredProducts] = useState([]); // Store what we show
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);

    // 2. Hook to get the URL parameters
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const searchKeyword = queryParams.get('search')?.toLowerCase() || "";

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [prodRes, catRes] = await Promise.all([
                    getAllProducts(),
                    getAllCategories()
                ]);
                setAllProducts(prodRes.data);
                setCategories(catRes.data);
            } catch (error) {
                console.error("Error fetching data", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    // 3. EFFECT: Filter products whenever the search keyword or allProducts changes
    useEffect(() => {
        if (searchKeyword) {
            const filtered = allProducts.filter(p => 
                p.name.toLowerCase().includes(searchKeyword) || 
                p.category?.name.toLowerCase().includes(searchKeyword)
            );
            setFilteredProducts(filtered);
        } else {
            setFilteredProducts(allProducts);
        }
    }, [searchKeyword, allProducts]);

    if (loading) return <div className="p-20 text-center">Loading...</div>;

    return (
        <div className="bg-gray-50 min-h-screen">
            <div className="max-w-[1600px] mx-auto px-4 py-8 lg:px-10">
                <div className="flex flex-col lg:flex-row gap-8">
                    
                    <CategorySidebar categories={categories} />

                    <main className="flex-grow">
                        <header className="mb-8">
                            <h1 className="text-3xl font-black text-gray-900 tracking-tight">
                                {searchKeyword ? `Results for "${searchKeyword}"` : "Our Collection"}
                            </h1>
                            <p className="text-gray-500 text-sm mt-1">
                                {filteredProducts.length} items found
                            </p>
                        </header>

                        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                            {filteredProducts.map(product => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>

                        {filteredProducts.length === 0 && (
                            <div className="text-center py-20 bg-white rounded-xl border border-dashed">
                                <p className="text-gray-400">No products match your search.</p>
                            </div>
                        )}
                    </main>

                    <AdSidebar />
                </div>
            </div>
        </div>
    );
};

export default ProductList;