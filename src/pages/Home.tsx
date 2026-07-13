import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import ScrollStack, { ScrollStackItem } from '../components/ScrollStack';
import { IMAGES } from '../data';

export default function Home() {
  const galleryRef = useRef<HTMLDivElement>(null);

  const scrollGalleryRight = () => {
    if (galleryRef.current) {
      galleryRef.current.scrollBy({ left: 300, behavior: 'smooth' });
    }
  };
  return (
    <>
      {/* SECTION 2 - Hero */}
      <section className="relative pt-28 md:pt-32 pb-4 md:pb-20 flex flex-col items-center justify-start md:justify-center min-h-[100dvh] md:min-h-[90vh]">
        <div className="absolute inset-0 flex items-center justify-center -z-10 pointer-events-none overflow-hidden">
          <span className="text-[35vw] md:text-[25vw] font-modak text-[#F4A804] opacity-5 select-none">JULIO</span>
        </div>
        <div className="z-10 text-center flex flex-col items-center relative w-full flex-grow">
          <h1 className="text-[18vw] sm:text-[14vw] md:text-[10vw] leading-none text-[#f91814] font-modak drop-shadow-sm uppercase">The Pizza</h1>
          <div className="flex items-center justify-center space-x-2 md:space-x-3 mt-2 md:mt-4 text-zinc-800 uppercase tracking-widest font-mouse text-base sm:text-lg md:text-2xl px-4">
            <span>Freshly Baked</span>
            <span className="w-1.5 h-1.5 rounded-full bg-zinc-300"></span>
            <span>Bold Flavors</span>
          </div>
          <div className="relative mt-6 md:mt-8 w-full max-w-4xl mx-auto flex flex-col justify-center z-10 group px-4 md:px-6 flex-grow">
            <div className="absolute top-0 inset-x-0 h-1/2 bg-gradient-to-b from-white/20 to-transparent z-20 pointer-events-none mix-blend-overlay hidden md:block"></div>
            <div className="relative w-full flex-grow md:flex-grow-0 flex items-center justify-center">
              <img 
                src={IMAGES.hero} 
                alt="JULIO Pizza" 
                className="w-full h-full md:h-auto absolute md:relative inset-0 md:max-w-2xl drop-shadow-2xl group-hover:scale-[1.02] transition-transform duration-700 ease-out z-10 rounded-[2rem] object-cover md:aspect-[4/3]"
                style={{ WebkitMaskImage: 'radial-gradient(ellipse at center, black 40%, transparent 70%)', maskImage: 'radial-gradient(ellipse at center, black 40%, transparent 70%)' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* NEW PREMIUM SECTION - Chef Note */}
      <section className="py-24 px-6 bg-[#f91814] text-white overflow-hidden relative">
        <div className="absolute inset-0 bg-white opacity-5"></div>
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center relative z-10">
          <div className="order-2 md:order-1 relative">
            <div className="absolute inset-0 translate-x-4 -translate-y-4 bg-white/20 rounded-[2rem] -z-10"></div>
            <img loading="lazy" src={IMAGES.chef} alt="Chef at work" className="w-full h-full object-cover rounded-[2rem] shadow-2xl transition-all duration-700 aspect-[3/4]" />
            <motion.div 
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
              viewport={{ once: true, margin: "-100px" }}
              className="absolute -bottom-8 -right-8 bg-white text-[#f91814] p-8 rounded-2xl shadow-xl max-w-xs hidden md:block"
            >
              <iconify-icon icon="solar:quote-right-bold" class="text-4xl opacity-50 mb-2"></iconify-icon>
              <p className="font-mouse text-2xl uppercase tracking-widest leading-relaxed">"The secret is in the time we give our dough."</p>
            </motion.div>
          </div>
          <div className="order-1 md:order-2 flex flex-col space-y-8">
            <h2 className="text-5xl md:text-7xl font-modak uppercase text-white leading-none">Artisan Craft.</h2>
            <p className="text-white/80 font-inter text-lg leading-relaxed max-w-lg">
              Every great pizza starts with respect for the process. At Julio, our dough is fermented for 72 hours, 
              giving it an unmatched lightness and complex flavor profile. We don't take shortcuts.
            </p>
            <Link to="/story" className="self-start group flex items-center space-x-4 border-b border-white/30 hover:border-white pb-2 transition-colors">
              <span className="font-mouse text-2xl uppercase tracking-widest text-white/80 group-hover:text-white transition-colors">Read Our Story</span>
              <iconify-icon icon="solar:arrow-right-linear" class="text-xl text-white group-hover:translate-x-2 transition-transform"></iconify-icon>
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 3 - About */}
      <section className="py-24 w-full bg-[#FFF9F2]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-modak text-[#f91814] uppercase">Cheesy and Perfectly Baked</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group rounded-[2rem] overflow-hidden border border-zinc-100 shadow-sm bg-white aspect-[4/5] relative">
              <img loading="lazy" src={IMAGES.about1} alt="About 1" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="group rounded-[2rem] overflow-hidden border border-zinc-100 shadow-sm bg-white aspect-[4/5] relative md:-mt-8 z-10">
              <img loading="lazy" src={IMAGES.about2} alt="About 2" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="group rounded-[2rem] overflow-hidden border border-zinc-100 shadow-sm bg-white aspect-[4/5] relative">
              <img loading="lazy" src={IMAGES.about3} alt="About 3" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 - Experience (Red Section) */}
      <section className="bg-[#f91814] text-white py-24 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 items-center">
          <div className="flex flex-col space-y-12">
            <div className="flex flex-col space-y-3">
              <iconify-icon icon="solar:fire-linear" class="text-3xl text-white" stroke-width="1.5"></iconify-icon>
              <h3 className="font-mouse text-3xl tracking-wide uppercase">Baked to perfection</h3>
              <p className="text-sm text-red-100/80 leading-relaxed font-inter">Our authentic wood-fired oven creates an irresistible crust.</p>
            </div>
            <div className="flex flex-col space-y-3">
              <iconify-icon icon="solar:shield-check-linear" class="text-3xl text-white" stroke-width="1.5"></iconify-icon>
              <h3 className="font-mouse text-3xl tracking-wide uppercase">Premium Quality</h3>
              <p className="text-sm text-red-100/80 leading-relaxed font-inter">Carefully sourced ingredients ensuring exceptional freshness every day.</p>
            </div>
          </div>
          
          <div className="relative flex justify-center items-center group">
             <img loading="lazy" src={IMAGES.experience} alt="Enjoying JULIO Pizza" className="w-full max-w-md h-auto drop-shadow-2xl group-hover:scale-[1.02] transition-transform duration-700 rounded-[2rem] object-cover aspect-square" />
          </div>
          
          <div className="flex flex-col space-y-12 md:text-right md:items-end">
            <div className="flex flex-col space-y-3 md:items-end">
              <iconify-icon icon="solar:leaf-linear" class="text-3xl text-white" stroke-width="1.5"></iconify-icon>
              <h3 className="font-mouse text-3xl tracking-wide uppercase">Fresh and Local</h3>
              <p className="text-sm text-red-100/80 leading-relaxed font-inter md:text-right">Crisp vegetables and handmade dough prepared by our local artisans.</p>
            </div>
            <div className="flex flex-col space-y-3 md:items-end">
              <iconify-icon icon="solar:heart-linear" class="text-3xl text-white" stroke-width="1.5"></iconify-icon>
              <h3 className="font-mouse text-3xl tracking-wide uppercase">Made with love</h3>
              <p className="text-sm text-red-100/80 leading-relaxed font-inter md:text-right">Each pizza is handcrafted to order, with passion and generosity.</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5 - Ingredients */}
      <section className="bg-[#F4EBE1] py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-6xl font-modak text-[#f91814] uppercase mb-4">Premium Ingredients</h2>
            <div className="flex items-center justify-center space-x-2 text-zinc-500">
              <span className="font-mouse uppercase tracking-widest text-xl">Slide down for more</span>
              <iconify-icon icon="solar:arrow-down-linear" class="text-xl animate-bounce"></iconify-icon>
            </div>
          </div>
          <div className="h-[70vh] md:h-[800px] w-full max-w-2xl mx-auto rounded-[3rem] overflow-hidden bg-white shadow-xl border border-zinc-100">
            <ScrollStack 
              useWindowScroll={false} 
              itemDistance={80} 
              baseScale={0.8}
              scaleDuration={0.4}
              blurAmount={2}
            >
              {[
                { img: IMAGES.ingredients.tomato, title: "Fresh Tomatoes", desc: "Hand-picked San Marzano" },
                { img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRk62OBoJl4MBahkLZbkO10XKP_twp-Hd5qKZHDdtO0yRawexf2o8JJ3WQ&s=10", title: "Melted Mozzarella", desc: "100% Buffalo Milk" },
                { img: IMAGES.ingredients.dough, title: "Artisan Dough", desc: "72-hour Fermentation" },
                { img: IMAGES.ingredients.basil, title: "Fresh Basil", desc: "Locally Grown" },
                { img: "https://images.pexels.com/photos/11710529/pexels-photo-11710529.jpeg?auto=compress&cs=tinysrgb&w=800", title: "Pepperoni", desc: "Aged & Cured" },
                { img: "https://images.pexels.com/photos/29935496/pexels-photo-29935496.jpeg?auto=compress&cs=tinysrgb&w=800", title: "Mushrooms", desc: "Earthy & Fresh" },
                { img: "https://images.pexels.com/photos/175740/pexels-photo-175740.jpeg?auto=compress&cs=tinysrgb&w=800", title: "Black Olives", desc: "Mediterranean Sourced" },
                { img: "https://images.pexels.com/photos/34413630/pexels-photo-34413630.jpeg?auto=compress&cs=tinysrgb&w=800", title: "Prosciutto", desc: "Thinly Sliced" },
                { img: "https://images.pexels.com/photos/8963968/pexels-photo-8963968.jpeg?auto=compress&cs=tinysrgb&w=800", title: "Truffle Oil", desc: "Aromatic Finish" }
              ].map((item, idx) => (
                <ScrollStackItem key={idx}>
                  <div className="bg-[#FFF9F2] rounded-[2rem] p-6 shadow-sm border border-[#eaddcf] flex flex-col items-center">
                    <div className="w-full h-48 md:h-64 flex items-center justify-center mb-6 rounded-2xl overflow-hidden bg-white/50">
                      <img loading="lazy" src={item.img} alt={item.title} className="w-full h-full object-cover" />
                    </div>
                    <div className="text-center">
                      <h4 className="font-mouse text-3xl uppercase tracking-wider text-[#f91814]">{item.title}</h4>
                      <p className="text-zinc-500 font-inter text-sm mt-2">{item.desc}</p>
                    </div>
                  </div>
                </ScrollStackItem>
              ))}
            </ScrollStack>
          </div>
        </div>
      </section>

      {/* NEW PREMIUM SECTION - Gallery Marquee */}
      <section className="py-24 bg-white flex flex-col border-y border-zinc-100 relative">
        <div className="w-full px-6 mb-6 flex justify-end">
          <div className="flex items-center space-x-2 text-zinc-400">
            <span className="font-mouse uppercase tracking-widest text-lg">Slide for more</span>
            <iconify-icon icon="solar:arrow-right-linear" class="text-xl animate-pulse"></iconify-icon>
          </div>
        </div>
        
        <div className="absolute right-4 top-1/2 -translate-y-1/2 z-20 md:hidden mt-6">
          <button 
            onClick={scrollGalleryRight}
            className="w-12 h-12 bg-white/90 backdrop-blur-sm shadow-xl rounded-full flex items-center justify-center text-[#f91814] border border-zinc-100 active:scale-95 transition-transform"
            aria-label="Scroll right"
          >
            <iconify-icon icon="solar:alt-arrow-right-linear" class="text-2xl"></iconify-icon>
          </button>
        </div>
        
        <div 
          ref={galleryRef}
          className="flex overflow-x-auto snap-x snap-mandatory hide-scrollbar w-full pb-8"
        >
          <div className="flex gap-6 px-6">
             {IMAGES.gallery.map((img, i) => (
                <div key={i} className="w-72 md:w-96 aspect-[4/5] md:aspect-square rounded-[2rem] overflow-hidden flex-shrink-0 relative group snap-center">
                  <img loading="lazy" src={img} alt="Gallery" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                    <span className="text-[#F4A804] font-mouse tracking-widest uppercase text-sm mb-1 transform translate-y-4 group-hover:translate-y-0 group-active:translate-y-0 transition-transform duration-300">Our Craft</span>
                    <h4 className="text-white font-modak text-2xl tracking-wide transform translate-y-4 group-hover:translate-y-0 group-active:translate-y-0 transition-transform duration-300 delay-75">Artisan Details</h4>
                  </div>
                </div>
             ))}
             {IMAGES.gallery.map((img, i) => (
                <div key={`dup-${i}`} className="w-72 md:w-96 aspect-[4/5] md:aspect-square rounded-[2rem] overflow-hidden flex-shrink-0 relative group snap-center">
                  <img loading="lazy" src={img} alt="Gallery" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                    <span className="text-[#F4A804] font-mouse tracking-widest uppercase text-sm mb-1 transform translate-y-4 group-hover:translate-y-0 group-active:translate-y-0 transition-transform duration-300">Our Craft</span>
                    <h4 className="text-white font-modak text-2xl tracking-wide transform translate-y-4 group-hover:translate-y-0 group-active:translate-y-0 transition-transform duration-300 delay-75">Artisan Details</h4>
                  </div>
                </div>
             ))}
          </div>
        </div>
      </section>

      {/* SECTION 8 - CTA */}
      <section className="py-32 px-6 bg-[#F4EBE1]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
          <div className="md:w-1/2 flex flex-col space-y-8">
            <h2 className="text-5xl md:text-7xl font-modak text-[#f91814] uppercase leading-none">Ready to indulge?</h2>
            <p className="text-lg text-zinc-600 font-inter max-w-md">Order online or visit us. Artisanal pizza has never been closer.</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/menu" className="bg-[#f91814] hover:bg-red-700 transition-colors duration-300 text-white rounded-full px-8 py-4 font-medium uppercase tracking-wide text-sm shadow-lg shadow-red-500/30 text-center">
                Order Now
              </Link>
              <Link to="/menu" className="bg-white hover:bg-zinc-50 border border-zinc-200 transition-colors duration-300 text-zinc-800 rounded-full px-8 py-4 font-medium uppercase tracking-wide text-sm text-center">
                View Menu
              </Link>
            </div>
          </div>
          <div className="md:w-1/2 relative w-full aspect-square md:aspect-auto md:h-[600px]">
            <div className="absolute inset-0 translate-x-4 translate-y-4 bg-gradient-to-tr from-zinc-200 to-zinc-100 rounded-[2rem] -z-10"></div>
            <div className="w-full h-full rounded-[2rem] overflow-hidden bg-white border border-zinc-100 shadow-sm relative group">
              <img loading="lazy" src={IMAGES.cta} alt="CTA Pizza" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
