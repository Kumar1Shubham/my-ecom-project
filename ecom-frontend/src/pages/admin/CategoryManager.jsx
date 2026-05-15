import React, { useState } from "react";
import { addCategory, deleteCategory } from "../../api/categoryApi";
import toast from "react-hot-toast";

const CategoryManager = ({ categories, refreshData }) => {
    const [newCategory, setNewCategory] = useState("");

    const handleAdd = async (e) => {
        e.preventDefault();
        try {
            await addCategory({ name: newCategory });
            toast.success("Category Added!");
            setNewCategory("");
            refreshData(); // Refresh the parent state
        } catch (err) {
            toast.error("Failed to add category");
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Delete this category? (Will fail if products are linked)")) {
            try {
                await deleteCategory(id);
                toast.success("Category deleted");
                refreshData();
            } catch (err) {
                toast.error("Cannot delete: Products are still linked to this category.");
            }
        }
    };

    return (
        <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
                <h2 className="text-xl font-semibold mb-4">Add Category</h2>
                <form onSubmit={handleAdd} className="flex flex-col gap-3">
                    <input
                        type="text"
                        placeholder="Category Name"
                        className="border p-2 rounded"
                        value={newCategory}
                        onChange={(e) => setNewCategory(e.target.value)}
                        required
                    />
                    <button className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700 font-bold">
                        Save Category
                    </button>
                </form>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
                <h2 className="text-lg font-semibold mb-3">Existing Categories</h2>
                <ul className="divide-y max-h-60 overflow-y-auto">
                    {categories.map((cat) => (
                        <li key={cat.id} className="py-2 flex justify-between items-center text-sm">
                            <span>{cat.name}</span>
                            <button onClick={() => handleDelete(cat.id)} className="text-red-500 hover:underline">
                                Delete
                            </button>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default CategoryManager;