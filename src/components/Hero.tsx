
import { Star, ArrowUpRight, Quote } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative w-full max-w-7xl mx-auto px-4 md:px-12 pt-20 pb-32 flex flex-col items-center">
      
      {/* Hello Badge */}
      <div className="inline-flex items-center justify-center px-6 py-2 border border-black rounded-full text-sm font-medium mb-6 relative">
        Hello!
        <span className="absolute -top-4 -right-6 text-orange-400">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 4V2"></path>
            <path d="M16 8l3-3"></path>
          </svg>
        </span>
      </div>

      {/* Main Heading text */}
      <h1 className="text-5xl md:text-7xl font-bold text-center leading-tight">
        I'm <span className="text-primary">Jenny</span>,<br />
        Product Designer
      </h1>

      {/* Main Content Area: Left Quote, Center Image, Right Stats */}
      <div className="flex flex-col md:flex-row w-full items-center justify-between mt-12 relative z-10">
        
        {/* Left Side Quote */}
        <div className="w-full md:w-1/4 mb-10 md:mb-0">
          <Quote className="text-blue-900 w-8 h-8 mb-4 opacity-70" />
          <p className="text-sm font-medium text-gray-700 leading-relaxed max-w-xs">
            Jenny's Exceptional product design ensure our website's success.<br/>
            Highly Recommended
          </p>
        </div>

        {/* Center Image with Circle Backplate */}
        <div className="w-full md:w-1/2 flex justify-center relative">
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-orange-300 rounded-full -z-10"></div>
          {/* We use a placeholder image */}
          <img 
            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80" 
            alt="Jenny" 
            className="w-[350px] h-[450px] object-cover rounded-b-none rounded-t-[200px]"
          />
          
          {/* Action Buttons floating over the image */}
          <div className="absolute -bottom-6 flex items-center p-2 bg-white/30 backdrop-blur-md rounded-full border border-white/40 shadow-xl">
            <button className="flex items-center space-x-2 bg-primary text-white px-8 py-3 rounded-full hover:bg-orange-600 transition-colors focus:outline-none">
              <span>Portfolio</span>
              <ArrowUpRight size={18} />
            </button>
            <button className="px-8 py-3 text-gray-800 font-medium hover:text-black transition-colors focus:outline-none">
              Hire me
            </button>
          </div>
        </div>

        {/* Right Side Stats */}
        <div className="w-full md:w-1/4 flex flex-col items-center md:items-end mt-16 md:mt-0">
          <div className="flex text-primary mb-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={20} fill="currentColor" className="mr-1" />
            ))}
          </div>
          <h2 className="text-4xl font-black text-gray-900">10 Years</h2>
          <p className="text-sm text-gray-600 font-medium">Experience</p>
        </div>
        
      </div>

      {/* Decorative lines */}
      <div className="absolute left-[20%] top-[40%] text-orange-400">
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 12c4-4 8-4 16 0"></path>
          <path d="M4 18c4-4 8-4 16 0"></path>
        </svg>
      </div>

    </section>
  );
}
