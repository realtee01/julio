import React, { useState } from 'react';
import { TOPPINGS, MENU_ITEMS } from '../data';
import { useLoyalty } from '../context/LoyaltyContext';

const BASE_PRICE = 12.0;

export default function Menu() {
  const [selectedToppings, setSelectedToppings] = useState<string[]>([]);
  const { currentTier, earnPointsFromOrder } = useLoyalty();

  const toggleTopping = (id: string) => {
    setSelectedToppings(prev => 
      prev.includes(id) ? prev.filter(t => t !== id) : [...prev, id]
    );
  };

  const totalPrice = BASE_PRICE + selectedToppings.reduce((total, id) => {
    const topping = TOPPINGS.find(t => t.id === id);
    return total + (topping ? topping.price : 0);
  }, 0);

  const customPointsPreview = Math.max(10, Math.round(totalPrice * currentTier.pointsPerDollar));

  return (
    <div className="pt-24 pb-32">
      {/* Menu Header */}
      <section className="py-20 px-6 text-center">
        <h1 className="text-6xl md:text-8xl font-modak text-[#f91814] uppercase">Our Menu</h1>
        <p className="text-zinc-600 font-inter mt-6 max-w-2xl mx-auto text-lg">
          Crafted with passion, baked to perfection. Explore our signature pizzas or create your own masterpiece — earn {currentTier.pointsPerDollar} loyalty pts per $1 as a {currentTier.name}.
        </p>
      </section>

      {/* Signature Pizzas */}
      <section className="px-6 max-w-7xl mx-auto mb-32">
        <div className="flex items-center space-x-4 mb-12">
          <h2 className="text-4xl font-mouse uppercase tracking-widest text-zinc-900">Signature Pizzas</h2>
          <div className="flex-grow h-px bg-zinc-200"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {MENU_ITEMS.map((item) => {
            const ptsForItem = Math.max(10, Math.round(item.price * currentTier.pointsPerDollar));
            return (
              <div key={item.id} className="flex flex-col sm:flex-row gap-6 group bg-white p-6 rounded-[2rem] shadow-sm hover:shadow-xl transition-all duration-300 border border-zinc-100">
                <div className="w-full sm:w-48 aspect-square rounded-[1.5rem] overflow-hidden flex-shrink-0">
                  <img loading="lazy" src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="flex flex-col justify-center flex-grow">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-2xl font-mouse uppercase tracking-wider text-[#f91814]">{item.name}</h3>
                    <span className="text-lg font-mono font-medium text-zinc-900">${item.price.toFixed(2)}</span>
                  </div>
                  <p className="text-zinc-500 font-inter text-sm leading-relaxed mb-6">{item.description}</p>
                  <div className="mt-auto flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => earnPointsFromOrder(item.name, item.price)}
                      className="text-sm uppercase tracking-wider font-semibold border-b-2 border-transparent hover:border-[#f91814] transition-colors text-zinc-800 cursor-pointer"
                    >
                      Add to order
                    </button>
                    <span className="text-xs font-mono font-semibold text-[#f91814] bg-[#f91814]/10 px-2.5 py-1 rounded-full">
                      +{ptsForItem} pts
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Build Your Own */}
      <section className="py-24 px-6 max-w-4xl mx-auto w-full">
        <div className="bg-[#f91814] rounded-[3rem] p-8 md:p-12 shadow-[0_20px_50px_-12px_rgba(249,24,20,0.3)] border border-[#f91814] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full -translate-y-1/2 translate-x-1/3 opacity-10 pointer-events-none"></div>
          
          <div className="relative z-10 text-center mb-10">
            <h2 className="text-4xl md:text-5xl font-modak text-white uppercase">Build Your Own</h2>
            <p className="text-white/80 font-inter mt-3 max-w-lg mx-auto">Start with our classic Margherita base (${BASE_PRICE.toFixed(2)}) and add your favorite toppings.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4 relative z-10">
            {TOPPINGS.map(topping => {
              const isSelected = selectedToppings.includes(topping.id);
              return (
                <button
                  key={topping.id}
                  onClick={() => toggleTopping(topping.id)}
                  className={`flex justify-between items-center p-4 rounded-xl border transition-all duration-300 ${
                    isSelected 
                      ? 'border-white bg-white shadow-md transform scale-[1.02]' 
                      : 'border-white/20 bg-white/5 hover:border-white/50 hover:bg-white/10'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-6 h-6 rounded-md border flex items-center justify-center transition-colors ${
                      isSelected ? 'bg-[#f91814] border-[#f91814]' : 'border-white/30 bg-transparent'
                    }`}>
                      {isSelected && <iconify-icon icon="solar:check-read-linear" class="text-white text-sm" stroke-width="2"></iconify-icon>}
                    </div>
                    <span className={`font-medium ${isSelected ? 'text-[#f91814]' : 'text-white'}`}>{topping.name}</span>
                  </div>
                  <span className={`font-mono text-sm ${isSelected ? 'text-[#f91814]/70' : 'text-white/60'}`}>+${topping.price.toFixed(2)}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-12 pt-8 border-t border-white/20 flex flex-col md:flex-row items-center justify-between relative z-10">
            <div className="flex flex-col mb-6 md:mb-0 text-center md:text-left">
              <span className="text-white/70 text-sm uppercase tracking-wider font-semibold">Total Price</span>
              <div className="flex items-baseline justify-center md:justify-start space-x-3 mt-1">
                <span className="text-4xl font-mouse text-white">${totalPrice.toFixed(2)}</span>
                <span className="text-xs font-mono font-semibold text-[#2c1608] bg-[#F4A804] px-2.5 py-0.5 rounded-full">
                  +{customPointsPreview} pts
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                const label = selectedToppings.length > 0
                  ? `Custom Pizza (${selectedToppings.length} toppings)`
                  : 'Custom Margherita Pizza';
                earnPointsFromOrder(label, totalPrice);
              }}
              className="bg-white hover:bg-zinc-100 text-[#f91814] transition-all duration-300 hover:scale-105 rounded-full px-10 py-4 font-medium uppercase tracking-wide text-sm shadow-lg w-full md:w-auto cursor-pointer"
            >
              Add Custom to Order
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
