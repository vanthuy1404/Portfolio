
import { ArrowUpRight } from 'lucide-react';

export default function Services() {
  const cards = [
    { title: 'UI / UX Design', delay: '' },
    { title: 'Web Design', delay: 'delay-100' },
    { title: 'Landing Page', delay: 'delay-200' },
  ];

  return (
    <section className="w-full bg-background-dark text-white py-24 px-4 md:px-12 rounded-[50px] md:rounded-[80px] mt-12 overflow-hidden relative shadow-2xl">
      
      {/* Decorative background shapes mimicking details in the image */}
      <div className="absolute top-0 right-[-10%] w-[500px] h-[500px] bg-gradient-to-br from-orange-500/[0.15] to-transparent rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-gradient-to-tr from-orange-400/[0.1] to-transparent rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10 w-full pl-0 md:pl-8">
        {/* Header Area */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 md:mb-0 border-l-4 border-primary pl-4 border-none relative">
            My <span className="text-primary">Services</span>
          </h2>
          <p className="max-w-xl text-gray-400 text-sm leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis lacus nunc, 
            posuere in justo vulputate, bibendum sodales.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, idx) => (
            <div 
              key={idx} 
              className={`bg-surface-dark/60 border border-white/5 backdrop-blur-md rounded-[32px] p-6 flex flex-col items-center justify-between h-[450px] group hover:border-white/15 transition-all duration-300 relative overflow-hidden ${card.delay}`}
            >
              {/* Card Title */}
              <h3 className="text-xl font-bold w-full text-left mt-2 z-10">{card.title}</h3>
              
              {/* Card Divider pseudo */}
              <div className="w-full h-px bg-white/10 my-6 z-10"></div>
              
              {/* Mobile App Screen Mockups (Placeholders) */}
              <div className="relative w-full flex-grow mt-4 flex justify-center items-end opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300 mt-12">
                <div className="w-[180px] h-[280px] bg-white rounded-t-2xl shadow-xl border border-gray-200 flex flex-col items-center justify-between p-2 overflow-hidden transform translate-y-12">
                  <div className="w-full h-8 bg-gray-100 rounded flex items-center px-2 space-x-1 mb-2">
                    <div className="w-2 h-2 rounded-full bg-red-400"></div>
                    <div className="w-2 h-2 rounded-full bg-yellow-400"></div>
                    <div className="w-2 h-2 rounded-full bg-green-400"></div>
                  </div>
                  <div className="w-full flex-grow bg-orange-50 rounded mb-2 flex items-center justify-center text-orange-200">
                    Image
                  </div>
                  <div className="w-full h-4 bg-gray-100 rounded"></div>
                </div>
              </div>

              {/* Action Button Overlaid on Bottom Right */}
              <button className="absolute bottom-6 right-6 w-14 h-14 bg-[#111111] hover:bg-primary transition-colors text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-primary/40 z-20 focus:outline-none">
                <ArrowUpRight size={24} />
              </button>
            </div>
          ))}
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center items-center space-x-2 mt-16 pb-4">
          <div className="w-8 h-2 bg-primary rounded-full cursor-pointer"></div>
          <div className="w-2 h-2 bg-gray-600 rounded-full hover:bg-gray-400 cursor-pointer transition-colors"></div>
          <div className="w-2 h-2 bg-gray-600 rounded-full hover:bg-gray-400 cursor-pointer transition-colors"></div>
          <div className="w-2 h-2 bg-gray-600 rounded-full hover:bg-gray-400 cursor-pointer transition-colors"></div>
        </div>

      </div>
    </section>
  );
}
