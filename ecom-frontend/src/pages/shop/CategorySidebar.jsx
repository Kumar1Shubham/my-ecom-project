import React from 'react';

const CategorySidebar = ({ categories }) => {
    return (
        <aside className="w-full lg:w-64 flex-shrink-0 mt-20">
            <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-5 sticky top-24">
                <h2 className="text-lg font-bold mb-4 text-gray-800 border-b pb-2 flex items-center gap-2">
                    <span className="text-blue-600">☰</span> Categories
                </h2>
                <ul className="space-y-3">
                    <li className="text-blue-600 font-bold cursor-pointer hover:bg-blue-50 p-2 rounded transition text-sm">
                        All Products
                    </li>
                    {categories.map(cat => (
                        <li key={cat.id} className="text-gray-600 hover:text-blue-600 hover:bg-gray-50 p-2 rounded cursor-pointer transition text-sm">
                            {cat.name}
                        </li>
                    ))}
                </ul>
            </div>
        </aside>
    );
};

export default CategorySidebar;