import React from 'react';
import { IMAGES } from '../data';

export default function Story() {
  return (
    <div className="pt-24 pb-32">
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden mx-6 rounded-[2rem] mt-6">
        <div className="absolute inset-0 z-0">
           <img loading="lazy" src={IMAGES.storyHero} alt="Our Story" className="w-full h-full object-cover" />
           <div className="absolute inset-0 bg-black/50"></div>
        </div>
        <div className="relative z-10 text-center max-w-3xl px-6">
          <h1 className="text-6xl md:text-8xl font-modak text-white uppercase drop-shadow-lg">Our Story</h1>
          <p className="text-zinc-200 font-inter mt-6 text-xl">A journey of passion, fire, and flour.</p>
        </div>
      </section>

      <section className="py-24 px-6 max-w-4xl mx-auto">
        <div className="flex flex-col space-y-12">
          <div className="prose prose-lg mx-auto text-zinc-600 font-inter leading-loose text-center">
            <p className="text-2xl text-zinc-900 font-mouse uppercase tracking-widest mb-8">It started in a small kitchen.</p>
            <p>
              Julio wasn't always a global brand. It began with a simple obsession: finding the perfect ratio of flour, water, salt, and yeast. 
              Our founder spent years traveling through the hills of Naples, learning from master pizzaiolos who had been passing down their 
              secrets for generations.
            </p>
          </div>
          
          <div className="w-full aspect-[21/9] rounded-[2rem] overflow-hidden my-12">
            <img loading="lazy" src={IMAGES.chef} alt="Chef preparing dough" className="w-full h-full object-cover transition-all duration-700" />
          </div>

          <div className="prose prose-lg mx-auto text-zinc-600 font-inter leading-loose text-center">
            <p className="text-2xl text-[#f91814] font-mouse uppercase tracking-widest mb-8">The 72-Hour Rule</p>
            <p>
              We believe that great things take time. That's why every batch of our dough undergoes a slow, cold fermentation process 
              lasting 72 hours. This isn't just a marketing gimmick; it's the scientific secret to a crust that is airy, digestible, 
              and complex in flavor. When it hits our 900-degree wood-fired oven, it blisters to perfection in just 90 seconds.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-12">
            <div className="w-full aspect-[4/5] rounded-[2rem] overflow-hidden group">
              <img loading="lazy" src={IMAGES.extra1} alt="Baking process" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="w-full aspect-[4/5] rounded-[2rem] overflow-hidden group md:translate-y-12">
              <img loading="lazy" src={IMAGES.extra2} alt="Fresh pizza" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-zinc-900 text-white px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-modak text-[#f91814] uppercase mb-16">The Values We Bake By</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
             <div className="flex flex-col items-center space-y-4">
                <iconify-icon icon="solar:leaf-linear" class="text-5xl text-[#f91814]"></iconify-icon>
                <h3 className="font-mouse text-2xl uppercase tracking-widest">Sourcing</h3>
                <p className="text-zinc-400 font-inter">We partner directly with farmers for our San Marzano tomatoes and dairy artisans for our mozzarella.</p>
             </div>
             <div className="flex flex-col items-center space-y-4">
                <iconify-icon icon="solar:fire-linear" class="text-5xl text-[#f91814]"></iconify-icon>
                <h3 className="font-mouse text-2xl uppercase tracking-widest">Tradition</h3>
                <p className="text-zinc-400 font-inter">Wood-fired ovens built by hand using bricks from Vesuvius. Heat that transforms.</p>
             </div>
             <div className="flex flex-col items-center space-y-4">
                <iconify-icon icon="solar:users-group-rounded-linear" class="text-5xl text-[#f91814]"></iconify-icon>
                <h3 className="font-mouse text-2xl uppercase tracking-widest">Community</h3>
                <p className="text-zinc-400 font-inter">A pizzeria is a gathering place. We build our spaces to foster connection and joy.</p>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
}
