import React from 'react';

export default function Contact() {
  return (
    <div className="pt-24 pb-32">
      <section className="py-20 px-6 text-center max-w-4xl mx-auto">
        <h1 className="text-6xl md:text-8xl font-modak text-[#f91814] uppercase">Say Ciao!</h1>
        <p className="text-zinc-600 font-inter mt-6 text-lg">
          Have a question about our menu, catering, or just want to tell us how much you love our pizza? We're all ears.
        </p>
      </section>

      <section className="px-6 max-w-5xl mx-auto">
        <div className="bg-white rounded-[2rem] shadow-xl border border-zinc-100 flex flex-col md:flex-row overflow-hidden">
          <div className="md:w-1/2 bg-zinc-900 text-white p-12 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute inset-0 bg-[#f91814] opacity-5"></div>
            <div className="relative z-10">
              <h2 className="text-4xl font-mouse uppercase tracking-widest mb-8">Get in Touch</h2>
              <div className="space-y-8">
                <div className="flex items-start space-x-4">
                  <iconify-icon icon="solar:letter-linear" class="text-3xl text-[#f91814]"></iconify-icon>
                  <div>
                    <h4 className="font-mouse text-xl uppercase tracking-widest">Email</h4>
                    <p className="text-zinc-400 font-inter mt-1">hello@juliopizza.com</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <iconify-icon icon="solar:phone-linear" class="text-3xl text-[#f91814]"></iconify-icon>
                  <div>
                    <h4 className="font-mouse text-xl uppercase tracking-widest">Phone</h4>
                    <p className="text-zinc-400 font-inter mt-1">+1 (555) 123-4567</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <iconify-icon icon="solar:map-point-linear" class="text-3xl text-[#f91814]"></iconify-icon>
                  <div>
                    <h4 className="font-mouse text-xl uppercase tracking-widest">HQ</h4>
                    <p className="text-zinc-400 font-inter mt-1">235 Bleecker St, New York, NY 10014</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative z-10 mt-16 pt-8 border-t border-zinc-800">
              <h4 className="font-mouse text-lg uppercase tracking-widest mb-4">Follow Us</h4>
              <div className="flex space-x-4">
                <a href="https://instagram.com" className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center text-white hover:bg-[#f91814] transition-colors">
                  <iconify-icon icon="mdi:instagram" class="text-xl"></iconify-icon>
                </a>
                <a href="https://facebook.com" className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center text-white hover:bg-[#f91814] transition-colors">
                  <iconify-icon icon="mdi:facebook" class="text-xl"></iconify-icon>
                </a>
              </div>
            </div>
          </div>
          
          <div className="md:w-1/2 p-12 bg-white">
            <h3 className="text-2xl font-mouse uppercase tracking-widest text-zinc-900 mb-8">Send a Message</h3>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm font-semibold text-zinc-700 uppercase tracking-wide mb-2">Name</label>
                <input type="text" className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 focus:outline-none focus:border-[#f91814] focus:ring-1 focus:ring-[#f91814] transition-colors font-inter" placeholder="Mario Rossi" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-zinc-700 uppercase tracking-wide mb-2">Email</label>
                <input type="email" className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 focus:outline-none focus:border-[#f91814] focus:ring-1 focus:ring-[#f91814] transition-colors font-inter" placeholder="mario@example.com" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-zinc-700 uppercase tracking-wide mb-2">Message</label>
                <textarea rows={4} className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 focus:outline-none focus:border-[#f91814] focus:ring-1 focus:ring-[#f91814] transition-colors font-inter resize-none" placeholder="How can we help you?"></textarea>
              </div>
              <button type="submit" className="w-full bg-[#f91814] hover:bg-red-700 transition-colors text-white py-4 rounded-xl font-medium uppercase tracking-widest shadow-lg shadow-red-500/20">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
