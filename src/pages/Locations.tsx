import React, { useState, useEffect } from 'react';
import { IMAGES } from '../data';

interface LocationType {
  name: string;
  imgs: string[];
  address: string;
  hours: string;
}

const LocationCard = ({ loc }: { loc: LocationType }) => {
  const [imgIndex, setImgIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setImgIndex(prev => (prev + 1) % loc.imgs.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [loc.imgs.length]);

  return (
    <div className="group relative rounded-[2rem] overflow-hidden bg-white shadow-sm hover:shadow-xl transition-all duration-300 border border-zinc-100 flex flex-col">
      <div className="aspect-[4/3] overflow-hidden relative bg-zinc-100">
        {loc.imgs.map((img, i) => (
          <img loading="lazy" 
            key={i}
            src={img} 
            alt={`${loc.name} - ${i + 1}`} 
            className={`absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-all duration-1000 ease-in-out ${i === imgIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'}`} 
          />
        ))}
      </div>
      <div className="p-8 flex flex-col flex-grow">
        <h3 className="text-[#f91814] font-mouse text-4xl uppercase tracking-wider mb-4">{loc.name}</h3>
        <div className="space-y-3 mt-auto">
          <div className="flex items-start space-x-3 text-zinc-600">
            <iconify-icon icon="solar:map-point-linear" class="text-xl mt-0.5 text-zinc-400"></iconify-icon>
            <span className="font-inter text-sm leading-relaxed">{loc.address}</span>
          </div>
          <div className="flex items-start space-x-3 text-zinc-600">
            <iconify-icon icon="solar:clock-circle-linear" class="text-xl mt-0.5 text-zinc-400"></iconify-icon>
            <span className="font-inter text-sm leading-relaxed">{loc.hours}</span>
          </div>
        </div>
        <button className="mt-8 w-full bg-zinc-900 hover:bg-[#f91814] transition-colors text-white py-3 rounded-full text-sm font-medium uppercase tracking-widest">
          Get Directions
        </button>
      </div>
    </div>
  );
};

export default function Locations() {
  const locationsList: LocationType[] = [
    { name: 'Berlin', imgs: [IMAGES.locations.berlin, "https://images.pexels.com/photos/34425634/pexels-photo-34425634.jpeg?auto=compress&cs=tinysrgb&w=800"], address: "Rosenthaler Str. 43, 10178 Berlin", hours: "Mon-Sun: 11:30 - 23:00" },
    { name: 'London', imgs: [IMAGES.locations.london, "https://images.pexels.com/photos/28683069/pexels-photo-28683069.jpeg?auto=compress&cs=tinysrgb&w=800"], address: "15-17 Broadwick St, London W1F 0DL", hours: "Mon-Sun: 12:00 - 23:30" },
    { name: 'New York', imgs: [IMAGES.locations.newYork, "https://images.pexels.com/photos/28997696/pexels-photo-28997696.jpeg?auto=compress&cs=tinysrgb&w=800"], address: "235 Bleecker St, New York, NY 10014", hours: "Mon-Sun: 11:00 - 00:00" },
    { name: 'Sydney', imgs: [IMAGES.locations.sydney, "https://images.pexels.com/photos/36855152/pexels-photo-36855152.jpeg?auto=compress&cs=tinysrgb&w=800"], address: "85-91 Oxford St, Darlinghurst NSW 2010", hours: "Mon-Sun: 12:00 - 22:30" },
    { name: 'Tokyo', imgs: [IMAGES.locations.tokyo, "https://images.pexels.com/photos/38485820/pexels-photo-38485820.jpeg?auto=compress&cs=tinysrgb&w=800"], address: "1 Chome-19-11 Jingumae, Shibuya City, Tokyo", hours: "Mon-Sun: 11:00 - 22:00" },
  ];

  return (
    <div className="pt-24 pb-32">
      <section className="py-20 px-6 text-center max-w-4xl mx-auto">
        <h1 className="text-6xl md:text-8xl font-modak text-[#f91814] uppercase">Find Us</h1>
        <p className="text-zinc-600 font-inter mt-6 text-lg">
          We bring our authentic wood-fired experience to cities around the globe.
        </p>
      </section>

      <section className="px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {locationsList.map((loc, idx) => (
            <LocationCard key={idx} loc={loc} />
          ))}
        </div>
      </section>
    </div>
  );
}
