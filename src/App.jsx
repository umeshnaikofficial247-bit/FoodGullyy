import React, { useState, useEffect } from 'react';
import { Search, ShoppingBag, MapPin, Phone, Mail, Clock, ChevronRight, Star, Coffee, Utensils, Filter, ArrowRight, Menu as MenuIcon, X, ChefHat } from 'lucide-react';

// --- MOCK DATA (Nakli Data dikhane ke liye) ---

const CATEGORIES = [
  { id: 'all', name: 'All Food', icon: <Utensils size={16} /> },
  { id: 'veg', name: 'Vegetarian', icon: <div className="w-4 h-4 bg-green-600 rounded-full border-2 border-green-800"></div> },
  { id: 'nonveg', name: 'Non-Vegetarian', icon: <div className="w-4 h-4 bg-red-600 rounded-full border-2 border-red-800"></div> },
  { id: 'coffee', name: 'Coffee', icon: <Coffee size={16} /> },
  { id: 'juice', name: 'Juice', icon: <span className="text-yellow-500">🥤</span> },
];

const FOOD_ITEMS = [
  { id: 1, name: 'Hyderabadi Biryani', price: 250, category: 'nonveg', image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&q=80&w=600', restaurant: 'Mahan Cafe' },
  { id: 2, name: 'Paneer Tikka', price: 180, category: 'veg', image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&q=80&w=600', restaurant: 'Royal Dine' },
  { id: 3, name: 'Cappuccino', price: 120, category: 'coffee', image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&q=80&w=600', restaurant: 'Mahan Cafe' },
  { id: 4, name: 'Chicken Lollipop', price: 220, category: 'nonveg', image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&q=80&w=600', restaurant: 'Mahan Cafe' },
  { id: 5, name: 'Fresh Orange Juice', price: 90, category: 'juice', image: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&q=80&w=600', restaurant: 'Juice Junction' },
  { id: 6, name: 'Veg Burger', price: 110, category: 'veg', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=600', restaurant: 'Burger Point' },
  { id: 7, name: 'Mutton Kossa', price: 350, category: 'nonveg', image: 'https://images.unsplash.com/photo-1585937421612-70a008356f36?auto=format&fit=crop&q=80&w=600', restaurant: 'Odisha Flavors' },
  { id: 8, name: 'Cold Coffee', price: 140, category: 'coffee', image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&q=80&w=600', restaurant: 'Mahan Cafe' },
];

const RESTAURANTS = [
  { 
    id: 1, 
    name: 'Mahan Cafe', 
    location: 'Nazara Pada, Kalahandi', 
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=1000',
    rating: 4.5,
    status: 'Open Now'
  },
  { 
    id: 2, 
    name: 'Odisha Flavors', 
    location: 'Main Road, Nuapada', 
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1000',
    rating: 4.2,
    status: 'Closes in 1 hr'
  },
  { 
    id: 3, 
    name: 'Urban Brew', 
    location: 'College Square, Bhawanipatna', 
    image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&q=80&w=1000',
    rating: 4.8,
    status: 'Open Now'
  },
];

// --- COMPONENTS ---

// 1. Navbar Component
const Navbar = ({ setView, view, cartCount }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-black text-white sticky top-0 z-50 shadow-lg border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center cursor-pointer" onClick={() => setView('home')}>
            <ChefHat className="text-orange-500 mr-2" size={32} />
            <div className="flex flex-col">
              <span className="text-2xl font-extrabold text-white tracking-wider leading-none">FOOD <span className="text-orange-500">GULLY</span></span>
              <span className="text-[10px] text-zinc-400 tracking-widest uppercase">Taste of Odisha</span>
            </div>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {['Home', 'Menu', 'Restaurants', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => setView(item.toLowerCase())}
                  className={`${view === item.toLowerCase() ? 'text-orange-500 border-b-2 border-orange-500' : 'text-zinc-300 hover:text-white'} px-3 py-2 text-sm font-bold uppercase tracking-wide transition-all duration-200`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* Cart Button */}
          <div className="hidden md:block">
            <button className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-2 rounded-full text-sm font-bold flex items-center gap-2 transition-transform hover:scale-105 shadow-lg shadow-orange-900/20">
              <ShoppingBag size={18} />
              <span>Orders ({cartCount})</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="-mr-2 flex md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-zinc-400 hover:text-white p-2">
              {isOpen ? <X /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-zinc-900 border-t border-zinc-800">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {['Home', 'Menu', 'Restaurants', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => {
                  setView(item.toLowerCase());
                  setIsOpen(false);
                }}
                className="text-zinc-300 hover:text-orange-500 block px-3 py-4 rounded-md text-base font-bold border-b border-zinc-800 w-full text-left"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

// 2. Page 1: Home (First Page Structure)
const HeroSection = ({ setView }) => {
  return (
    <div className="relative w-full min-h-[calc(100vh-80px)] bg-[#FDF8F3] flex flex-col md:flex-row overflow-hidden">
      
      {/* Left Content */}
      <div className="w-full md:w-1/2 flex flex-col justify-center px-8 md:px-20 py-12 z-10">
        <div className="inline-block px-4 py-1 bg-orange-100 text-orange-600 rounded-full text-sm font-bold tracking-widest w-fit mb-6">
          LOCAL FOOD • LOCAL PRICE
        </div>
        <h1 className="text-5xl md:text-7xl font-black text-black leading-[1.1] mb-6 font-serif">
          Discover the <br />
          <span className="text-orange-600">Real Taste</span> <br />
          Near You
        </h1>
        <p className="text-zinc-600 text-lg mb-8 max-w-md leading-relaxed font-medium">
          Odisha ke best cafes aur restaurants ab ek jagah. Menu check karo, price dekho aur <span className="text-black font-bold bg-orange-200 px-1">20% dekar pre-order karo</span>.
        </p>
        
        <div className="flex gap-4">
          <button onClick={() => setView('menu')} className="bg-black text-white px-8 py-4 rounded-full font-bold shadow-xl hover:bg-zinc-800 transition-all flex items-center gap-2">
            Explore Menu <ArrowRight size={18}/>
          </button>
        </div>
      </div>

      {/* Right Design (Visual Structure) */}
      <div className="w-full md:w-1/2 bg-emerald-900 relative flex flex-col justify-center items-center p-8 md:rounded-l-[60px] shadow-2xl overflow-hidden">
        {/* Background Rings */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-white/10 rounded-full"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] border border-white/10 rounded-full"></div>

        {/* Search Bar */}
        <div className="absolute top-8 right-8 md:right-16 w-64 md:w-80 z-20">
          <div className="relative group">
            <input 
              type="text" 
              placeholder="Search for Biryani, Coffee..." 
              className="w-full bg-white/10 backdrop-blur-md border border-white/20 rounded-full py-3 px-6 text-white placeholder-gray-300 focus:outline-none focus:bg-white/20 transition-all"
            />
            <Search className="absolute right-4 top-3 text-white/70 group-hover:text-white" size={20} />
          </div>
        </div>

        {/* The 3 Floating Boxes Structure */}
        <div className="space-y-6 w-full max-w-sm relative z-10 mt-10 md:mt-0">
          
          {/* Box 1 */}
          <div onClick={() => setView('menu')} className="bg-white p-4 rounded-2xl shadow-2xl transform translate-x-8 hover:translate-x-4 transition-all duration-300 cursor-pointer flex items-center gap-4 group">
            <div className="w-16 h-16 bg-orange-100 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
               <img src="https://cdn-icons-png.flaticon.com/512/1046/1046751.png" alt="Biryani" className="w-10 h-10"/>
            </div>
            <div>
              <h3 className="font-bold text-black text-lg">Biryani Special</h3>
              <p className="text-xs text-gray-500">Mahan Cafe & more</p>
            </div>
            <div className="ml-auto bg-black text-white text-xs font-bold px-3 py-1 rounded-full">HOT</div>
          </div>

          {/* Box 2 */}
          <div onClick={() => setView('menu')} className="bg-white p-4 rounded-2xl shadow-2xl transform -translate-x-4 hover:translate-x-0 transition-all duration-300 cursor-pointer flex items-center gap-4 group">
            <div className="w-16 h-16 bg-yellow-100 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
               <img src="https://cdn-icons-png.flaticon.com/512/3054/3054889.png" alt="Fast Food" className="w-10 h-10"/>
            </div>
            <div>
              <h3 className="font-bold text-black text-lg">Fast Food</h3>
              <p className="text-xs text-gray-500">Burgers, Rolls, Fries</p>
            </div>
          </div>

          {/* Box 3 */}
          <div className="bg-gradient-to-r from-orange-500 to-red-600 p-4 rounded-2xl shadow-2xl transform translate-x-8 hover:translate-x-4 transition-all duration-300 cursor-pointer flex items-center gap-4 text-white">
            <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
               <Clock size={32} className="text-white" />
            </div>
            <div>
              <h3 className="font-bold text-lg">Pre-Order Now</h3>
              <p className="text-xs text-orange-100 opacity-90">Pay only 20% Advance</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

// 3. Page 2: Menu & Food Section
const MenuSection = ({ addToCart }) => {
  const [activeCat, setActiveCat] = useState('all');
  
  const filteredItems = activeCat === 'all' 
    ? FOOD_ITEMS 
    : FOOD_ITEMS.filter(item => item.category === activeCat);

  return (
    <div className="min-h-screen bg-zinc-50 py-12 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-black mb-2 font-serif">Explore <span className="text-orange-600">Menu</span></h2>
          <p className="text-gray-500">Select category and book your meal before it runs out!</p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12 sticky top-24 z-30 py-2 bg-zinc-50/95 backdrop-blur-sm w-full">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCat(cat.id)}
              className={`flex items-center gap-2 px-5 py-2 rounded-full font-bold text-sm transition-all duration-300 border ${
                activeCat === cat.id 
                  ? 'bg-black text-white border-black shadow-lg transform scale-105' 
                  : 'bg-white text-gray-600 border-gray-200 hover:border-orange-500 hover:text-orange-500'
              }`}
            >
              {cat.icon}
              {cat.name}
            </button>
          ))}
        </div>

        {/* Food Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <div key={item.id} className="bg-white rounded-2xl shadow-sm hover:shadow-2xl transition-all duration-300 overflow-hidden group border border-gray-100 flex flex-col">
              {/* Image Area */}
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-md px-2 py-1 rounded text-[10px] font-bold text-white uppercase tracking-wider">
                  {item.restaurant}
                </div>
              </div>
              
              {/* Content Area */}
              <div className="p-5 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-bold text-gray-900 leading-tight">{item.name}</h3>
                  <div className={`mt-1 p-1 rounded border ${item.category === 'nonveg' ? 'border-red-500' : item.category === 'veg' ? 'border-green-500' : 'border-yellow-500'}`}>
                    <div className={`w-2 h-2 rounded-full ${item.category === 'nonveg' ? 'bg-red-500' : item.category === 'veg' ? 'bg-green-500' : 'bg-yellow-500'}`}></div>
                  </div>
                </div>
                
                {/* Price Section */}
                <div className="mt-auto pt-4 border-t border-dashed border-gray-200">
                  <div className="flex justify-between items-center mb-3">
                     <div>
                        <span className="text-xs text-gray-400 block">Full Price</span>
                        <span className="text-xl font-bold text-gray-800">₹{item.price}</span>
                     </div>
                     <div className="text-right">
                        <span className="text-xs text-orange-600 font-bold block">Pay 20% Now</span>
                        <span className="text-xl font-bold text-orange-600">₹{Math.round(item.price * 0.20)}</span>
                     </div>
                  </div>

                  <button 
                    onClick={() => addToCart(item)}
                    className="w-full bg-black text-white py-3 rounded-xl font-bold text-sm hover:bg-orange-600 hover:shadow-orange-500/30 transition-all flex items-center justify-center gap-2 group-hover:shadow-lg"
                  >
                     Pre-Order Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// 4. Page 3: Restaurant List (With Animation & Modal)
const RestaurantSection = () => {
  const [selectedRest, setSelectedRest] = useState(null);

  // Filter food items for the selected restaurant
  const restaurantMenu = selectedRest ? FOOD_ITEMS.filter(f => f.restaurant === selectedRest.name) : [];

  return (
    <div className="min-h-screen bg-black py-16 px-4 md:px-8 relative overflow-hidden">
      {/* Background effect */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-orange-600 rounded-full blur-[150px] opacity-20 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 font-serif">Partner <span className="text-orange-500">Restaurants</span></h2>
          <p className="text-zinc-400 text-lg">Direct hamare website se judiye aur scam se bachiye.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {RESTAURANTS.map((rest) => (
            <div key={rest.id} className="bg-zinc-900/50 backdrop-blur-sm rounded-3xl overflow-hidden hover:bg-zinc-800 transition-all duration-500 border border-zinc-800 hover:border-orange-500/50 group hover:-translate-y-2">
              <div className="h-56 relative overflow-hidden">
                <img src={rest.image} alt={rest.name} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700" />
                <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-zinc-900 to-transparent h-32"></div>
                <div className="absolute bottom-4 left-6">
                  <h3 className="text-3xl font-bold text-white mb-1 shadow-black drop-shadow-lg">{rest.name}</h3>
                  <div className="flex items-center text-orange-400 text-sm font-medium">
                    <MapPin size={14} className="mr-1" />
                    {rest.location}
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-1 bg-zinc-800 px-2 py-1 rounded text-yellow-500 border border-zinc-700">
                      <Star size={14} fill="currentColor" />
                      <span className="font-bold text-sm">{rest.rating}</span>
                    </div>
                    <span className="text-green-400 text-xs font-bold tracking-wider uppercase border border-green-900 bg-green-900/20 px-2 py-1 rounded">{rest.status}</span>
                </div>

                <button 
                  onClick={() => setSelectedRest(rest)}
                  className="w-full bg-white text-black py-4 rounded-xl font-bold hover:bg-orange-500 hover:text-white transition-all flex items-center justify-between px-6 group-hover:shadow-[0_0_20px_rgba(249,115,22,0.4)]"
                >
                  <span>View Menu</span>
                  <ArrowRight size={20} className="transform group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* RESTAURANT MENU MODAL (Popup) */}
        {selectedRest && (
          <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-[60] p-4 backdrop-blur-md animate-in fade-in duration-200">
            <div className="bg-white rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-hidden shadow-2xl flex flex-col md:flex-row">
              
              {/* Modal Sidebar (Info) */}
              <div className="w-full md:w-1/3 bg-zinc-100 p-8 flex flex-col">
                 <h2 className="text-3xl font-black text-black mb-2">{selectedRest.name}</h2>
                 <p className="text-zinc-500 text-sm mb-6 flex items-center gap-1"><MapPin size={14}/> {selectedRest.location}</p>
                 
                 <div className="bg-white p-4 rounded-xl border border-gray-200 mb-6">
                    <p className="text-xs text-gray-500 uppercase tracking-wider font-bold mb-2">Opening Hours</p>
                    <p className="text-sm font-bold text-black flex items-center gap-2"><Clock size={16} className="text-orange-500"/> 10:00 AM - 10:00 PM</p>
                 </div>

                 <button onClick={() => setSelectedRest(null)} className="mt-auto flex items-center justify-center gap-2 text-gray-500 hover:text-red-500 transition-colors font-bold py-3">
                   <X size={20} /> Close Menu
                 </button>
              </div>

              {/* Modal Content (Menu List) */}
              <div className="w-full md:w-2/3 p-8 overflow-y-auto">
                 <h3 className="text-xl font-bold text-black mb-6 border-b pb-2">Available Items</h3>
                 
                 {restaurantMenu.length > 0 ? (
                   <div className="space-y-4">
                     {restaurantMenu.map(item => (
                       <div key={item.id} className="flex items-center justify-between bg-white border border-gray-100 p-3 rounded-xl hover:shadow-md transition-shadow">
                         <div className="flex items-center gap-4">
                            <div className="w-16 h-16 rounded-lg bg-gray-100 overflow-hidden">
                              <img src={item.image} className="w-full h-full object-cover" alt=""/>
                            </div>
                            <div>
                              <h4 className="font-bold text-gray-800">{item.name}</h4>
                              <p className="text-xs text-gray-500">{item.category === 'veg' ? 'Veg' : 'Non-Veg'}</p>
                            </div>
                         </div>
                         <div className="text-right">
                            <p className="font-bold text-lg">₹{item.price}</p>
                            <button className="text-[10px] bg-black text-white px-2 py-1 rounded font-bold hover:bg-orange-600">ADD</button>
                         </div>
                       </div>
                     ))}
                     <div className="text-center mt-8 p-4 bg-orange-50 rounded-xl border border-orange-100">
                        <p className="text-orange-800 text-sm font-bold">More items coming soon!</p>
                     </div>
                   </div>
                 ) : (
                   <div className="text-center py-10 text-gray-400">
                     No specific items listed for this demo yet. <br/> Try "Mahan Cafe".
                   </div>
                 )}
              </div>

            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// 5. Page 4: Contact Us
const ContactSection = () => {
  return (
    <div className="min-h-screen bg-[#FDF8F3] py-12 px-4 flex items-center justify-center">
      <div className="max-w-5xl w-full bg-white rounded-[40px] shadow-2xl overflow-hidden flex flex-col md:flex-row border border-gray-100">
        
        {/* Dark Side */}
        <div className="w-full md:w-2/5 bg-black p-12 flex flex-col justify-between relative overflow-hidden">
           <div className="absolute top-0 right-0 w-64 h-64 bg-orange-600 rounded-full blur-[80px] opacity-30 transform translate-x-1/2 -translate-y-1/2"></div>
           
           <div>
             <h4 className="text-orange-500 font-bold tracking-widest text-sm mb-2">GET IN TOUCH</h4>
             <h2 className="text-4xl font-bold text-white mb-6 font-serif">Let's Talk Food.</h2>
             <p className="text-zinc-400 leading-relaxed">Partner ban na hai ya order mein dikkat hai? Hame direct message karein.</p>
           </div>
           
           <div className="space-y-8 mt-12">
             <div className="flex items-center gap-5 group">
               <div className="w-12 h-12 bg-zinc-900 rounded-2xl flex items-center justify-center text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                 <Phone size={24} />
               </div>
               <div>
                 <p className="text-xs text-zinc-500 uppercase font-bold">Call Us</p>
                 <p className="text-white font-bold text-lg">+91 98765 43210</p>
               </div>
             </div>

             <div className="flex items-center gap-5 group">
               <div className="w-12 h-12 bg-zinc-900 rounded-2xl flex items-center justify-center text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                 <Mail size={24} />
               </div>
               <div>
                 <p className="text-xs text-zinc-500 uppercase font-bold">Email Us</p>
                 <p className="text-white font-bold text-lg">help@foodgully.com</p>
               </div>
             </div>
           </div>

           <div className="mt-12 pt-8 border-t border-zinc-800">
             <p className="text-zinc-600 text-xs">© 2025 Food Gully Odisha. All rights reserved.</p>
           </div>
        </div>

        {/* Light Form Side */}
        <div className="w-full md:w-3/5 p-12 bg-white">
           <h3 className="text-2xl font-bold text-black mb-8">Send a Message</h3>
           <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-2">First Name</label>
                  <input type="text" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-orange-500 focus:bg-white transition-all" placeholder="John" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Last Name</label>
                  <input type="text" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-orange-500 focus:bg-white transition-all" placeholder="Doe" />
                </div>
             </div>
             
             <div>
               <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Email Address</label>
               <input type="email" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-orange-500 focus:bg-white transition-all" placeholder="john@example.com" />
             </div>

             <div>
               <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Message</label>
               <textarea className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 h-32 focus:outline-none focus:border-orange-500 focus:bg-white transition-all resize-none" placeholder="Write your query here..."></textarea>
             </div>

             <button className="w-full bg-orange-600 text-white font-bold py-4 rounded-xl hover:bg-black transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1">
               Submit Request
             </button>
           </form>
        </div>
      </div>
    </div>
  );
};

// --- MAIN APP ---

const FoodGullyApp = () => {
  const [view, setView] = useState('home');
  const [cartCount, setCartCount] = useState(0);

  const addToCart = (item) => {
    setCartCount(prev => prev + 1);
    // Simple notification
    const payAmount = Math.round(item.price * 0.20);
    alert(`Added ${item.name}!\nTotal Price: ₹${item.price}\nPre-order Amount to Pay Now: ₹${payAmount}`);
  };

  return (
    <div className="font-sans text-gray-900 antialiased selection:bg-orange-100 selection:text-orange-900">
      <Navbar setView={setView} view={view} cartCount={cartCount} />
      
      {view === 'home' && <HeroSection setView={setView} />}
      {view === 'menu' && <MenuSection addToCart={addToCart} />}
      {view === 'restaurants' && <RestaurantSection />}
      {view === 'contact' && <ContactSection />}
    </div>
  );
};

export default FoodGullyApp;
