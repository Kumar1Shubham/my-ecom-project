import React from 'react';

const AdSidebar = () => {
    return (
        <aside className="w-full lg:w-72 flex-shrink-0 mt-20">
            <div className="sticky top-24 space-y-6">
                {/* Ad Card: Discount */}
                <div className="bg-gradient-to-br from-indigo-600 to-blue-700 rounded-xl overflow-hidden shadow-lg group cursor-pointer">
                    <img 
                        src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=500" 
                        className="w-full h-32 object-cover mix-blend-overlay group-hover:scale-110 transition duration-500"
                        alt="Ad"
                    />
                    <div className="p-4">
                        <h3 className="text-white font-bold text-sm">Flash Sale!</h3>
                        <p className="text-blue-100 text-xs mt-1">Extra 10% off on Electronics</p>
                    </div>
                </div>

                {/* Ad Card: Vertical Poster */}
                <div className="relative rounded-xl overflow-hidden shadow-lg h-96 group cursor-pointer">
                    <img 
                        src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=500" 
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                        alt="Music Ad"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent p-5 flex flex-col justify-end">
                        <p className="text-yellow-400 text-[10px] font-bold uppercase tracking-widest mb-1">New Arrival</p>
                        <h3 className="text-white font-bold text-xl">Premium Sound</h3>
                        <button className="mt-4 bg-white text-black text-xs font-bold py-2 px-4 rounded-full hover:bg-yellow-400 transition">
                            Explore
                        </button>
                    </div>
                </div>
            </div>
        </aside>
    );
};

export default AdSidebar;