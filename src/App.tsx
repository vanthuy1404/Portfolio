import { useState, useEffect } from 'react';

const FloatingDecorations = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 opacity-60">
    <div className="absolute top-[10%] left-[5%] text-purple-400/50 animate-[bounce_4s_infinite]"><span className="material-symbols-outlined text-5xl" style={{fontVariationSettings: "'FILL' 1"}}>interests</span></div>
    <div className="absolute top-[30%] right-[8%] text-pink-400/40 animate-[spin_9s_linear_infinite]"><span className="material-symbols-outlined text-4xl" style={{fontVariationSettings: "'FILL' 1"}}>change_history</span></div>
    <div className="absolute top-[60%] left-[10%] text-[#ffae26]/50 animate-[pulse_5s_infinite]"><span className="material-symbols-outlined text-6xl" style={{fontVariationSettings: "'FILL' 1"}}>star</span></div>
    <div className="absolute bottom-[20%] right-[12%] text-[#ff6a2a]/30 animate-[spin_11s_linear_infinite]"><span className="material-symbols-outlined text-5xl" style={{fontVariationSettings: "'FILL' 1"}}>hexagon</span></div>
    <div className="absolute bottom-[35%] left-[8%] text-blue-400/30 animate-bounce"><span className="material-symbols-outlined text-7xl" style={{fontVariationSettings: "'FILL' 1"}}>circle</span></div>
    <div className="absolute top-[45%] right-[15%] text-indigo-400/40 animate-pulse"><span className="material-symbols-outlined text-3xl" style={{fontVariationSettings: "'FILL' 1"}}>diamond</span></div>
    <div className="absolute bottom-[5%] left-[40%] text-yellow-300/60 animate-[bounce_6s_infinite]"><span className="material-symbols-outlined text-4xl" style={{fontVariationSettings: "'FILL' 1"}}>bedtime</span></div>
  </div>
);

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [portfolioIndex, setPortfolioIndex] = useState(0);

  const portfolioTabs = ['Landing Page', 'Product Design', 'Animation', 'Glassmorphism', 'Cards'];

  const portfolioContent = [
    [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAyks62fiNzP4kA-GXzgP_O8U4ZkV7TRjBYzKHtudZwiss7URDrtrm8f_F6FoZedL4CwofFH80pwFK7ghz-BZK0pPCP7fsR1WpXuzRzWtXIvYgxIAFE1c0j3ZSk9ETq2pXZn-UMgO9NBaWVr4AgAPoTTNwcKlt67fq6thJLvypohgOoA4OF1ESs3ulPbBORzg89o-ij54SGNNSxc8QWkJ0Jv-mTICHefvG-acbc0bJCKNXaofasNsw-AfjnM9KcCkUumHozpCb9M5th",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD6jHxy2HklN2ZYJefaYGwNIgxYP8hE48T3RXwsrGVLdRv2uQlXqWK8K5ySzVSmR1AiCtpArmCW7p1_p_XlBkT1ZKJMgsQXd5XLsgjphrFLA2N26gg5w9n290fMbP8UvmUIzjyTQ9Y9YGT4XFKFrTFvR3VEOqqbF8UdmDbUPQAgtO5MiTeUPSHBUTat3PC-4tYyykhwUaCaqTuZlKZUpphFw4hBqy5zKTfWMmT74pPS0HXPXDThEW7HT8WM5B7m22XLf--fYQjRRSN6"
    ],
    [
      "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1512486130939-2c4f79935e4f?q=80&w=1000&auto=format&fit=crop"
    ],
    [
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?q=80&w=1000&auto=format&fit=crop"
    ],
    [
      "https://images.unsplash.com/photo-1618761714954-0b8cd0026356?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=1000&auto=format&fit=crop"
    ],
    [
      "https://images.unsplash.com/photo-1607252656733-fd742b25d5ce?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1000&auto=format&fit=crop"
    ]
  ];

  useEffect(() => {
    const timer = setTimeout(() => {
      setPortfolioIndex((portfolioIndex + 1) % portfolioTabs.length);
    }, 5000);
    return () => clearTimeout(timer);
  }, [portfolioIndex]);

  useEffect(() => {
    const handleScroll = () => {
      // Order of sections on the page
      const sections = ['home', 'service', 'resume', 'about', 'project', 'contact'];
      let found = false;
      for (let i = sections.length - 1; i >= 0; i--) {
        const id = sections[i];
        const element = document.getElementById(id);
        if (element) {
          const rect = element.getBoundingClientRect();
          // If the section top is above 50% of the viewport height, mark as active
          if (rect.top <= window.innerHeight / 2) {
            setActiveTab(id);
            found = true;
            break;
          }
        }
      }
      if (!found && window.scrollY === 0) setActiveTab('home');
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // init on mount
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'service', label: 'Service' },
    { id: 'resume', label: 'Resume' },
    { id: 'project', label: 'Project' },
    { id: 'contact', label: 'Contact' }
  ];

  return (
    <div className="bg-surface font-body text-on-surface">
      {/* TopNavBar */}
      <nav className="fixed top-4 left-1/2 -translate-x-1/2 w-[95%] max-w-5xl rounded-full border border-white/10 bg-inverse-surface/80 backdrop-blur-xl flex justify-between items-center px-8 py-4 z-50 shadow-[0_20px_50px_rgba(255,106,42,0.1)]">
        <div className="text-2xl font-black text-[#ff6a2a] tracking-tighter">3CREA</div>
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = activeTab === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`font-headline transition-colors ${
                  isActive 
                    ? 'text-[#ff6a2a] font-bold border-b-2 border-[#ff6a2a] pb-1' 
                    : 'text-white/70 font-medium hover:text-[#ff6a2a]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </div>
        <button className="bg-[#ff6a2a] text-white px-6 py-2.5 rounded-full font-bold hover:scale-105 active:scale-95 transition-all shadow-lg">Hire Me</button>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen pt-32 flex flex-col items-center justify-center overflow-hidden px-6">
        {/* Colorful Animated Background Blobs */}
        <div className="absolute top-[10%] left-[10%] w-[500px] h-[500px] bg-gradient-to-r from-[#ff6a2a]/40 to-pink-500/30 blur-[120px] rounded-full -z-10 animate-[spin_10s_linear_infinite]"></div>
        <div className="absolute bottom-[10%] right-[10%] w-[600px] h-[600px] bg-gradient-to-r from-purple-500/30 to-[#ffae26]/30 blur-[120px] rounded-full -z-10 animate-[spin_15s_linear_infinite_reverse]"></div>
        <div className="absolute top-[40%] left-[50%] -translate-x-1/2 w-[800px] h-[300px] bg-[#ff6a2a]/15 blur-[150px] rounded-full -z-10"></div>
        
        {/* Floating Decorative Elements - Left Side */}
        <div className="absolute top-[15%] left-[8%] text-purple-400/50 animate-[bounce_3s_infinite]"><span className="material-symbols-outlined text-5xl" style={{fontVariationSettings: "'FILL' 1"}}>interests</span></div>
        <div className="absolute top-[35%] left-[12%] text-pink-400/40 animate-[spin_8s_linear_infinite]"><span className="material-symbols-outlined text-3xl" style={{fontVariationSettings: "'FILL' 1"}}>change_history</span></div>
        <div className="absolute top-[55%] left-[5%] text-[#ffae26]/50 animate-[pulse_4s_infinite]"><span className="material-symbols-outlined text-6xl" style={{fontVariationSettings: "'FILL' 1"}}>star</span></div>
        <div className="absolute bottom-[25%] left-[15%] text-[#ff6a2a]/30 animate-[spin_12s_linear_infinite]"><span className="material-symbols-outlined text-4xl" style={{fontVariationSettings: "'FILL' 1"}}>hexagon</span></div>
        <div className="absolute bottom-[40%] left-[4%] text-blue-400/20 animate-bounce"><span className="material-symbols-outlined text-7xl" style={{fontVariationSettings: "'FILL' 1"}}>circle</span></div>
        <div className="absolute top-[25%] left-[20%] text-indigo-400/40 animate-pulse"><span className="material-symbols-outlined text-2xl" style={{fontVariationSettings: "'FILL' 1"}}>diamond</span></div>
        <div className="absolute bottom-[10%] left-[8%] text-yellow-300/60 animate-[bounce_4s_infinite]"><span className="material-symbols-outlined text-4xl" style={{fontVariationSettings: "'FILL' 1"}}>bedtime</span></div>

        {/* Floating Decorative Elements - Right Side */}
        <div className="absolute top-[20%] right-[15%] text-[#ff6a2a]/60 animate-[bounce_4s_infinite_reverse]"><span className="material-symbols-outlined text-6xl" style={{fontVariationSettings: "'FILL' 1"}}>star</span></div>
        <div className="absolute top-[30%] right-[5%] text-pink-400/30 animate-[spin_7s_linear_infinite_reverse]"><span className="material-symbols-outlined text-4xl" style={{fontVariationSettings: "'FILL' 1"}}>change_history</span></div>
        <div className="absolute top-[45%] right-[20%] text-purple-500/40 animate-pulse"><span className="material-symbols-outlined text-2xl" style={{fontVariationSettings: "'FILL' 0"}}>circle</span></div>
        <div className="absolute bottom-[35%] right-[12%] text-[#ffae26]/50 animate-[spin_10s_linear_infinite]"><span className="material-symbols-outlined text-5xl" style={{fontVariationSettings: "'FILL' 1"}}>interests</span></div>
        <div className="absolute bottom-[15%] right-[8%] text-[#ff6a2a]/20 animate-bounce"><span className="material-symbols-outlined text-7xl" style={{fontVariationSettings: "'FILL' 1"}}>hexagon</span></div>
        <div className="absolute top-[10%] right-[25%] text-purple-300/40 animate-pulse"><span className="material-symbols-outlined text-3xl" style={{fontVariationSettings: "'FILL' 1"}}>bedtime</span></div>
        <div className="absolute bottom-[20%] right-[22%] text-pink-500/50 animate-[spin_6s_linear_infinite]"><span className="material-symbols-outlined text-4xl" style={{fontVariationSettings: "'FILL' 1"}}>star</span></div>

        <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full border border-[#ff6a2a]/50 bg-white/70 backdrop-blur-md mb-8 shadow-[0_0_20px_rgba(255,106,42,0.3)]">
          <span className="text-[#ff6a2a] font-black tracking-widest uppercase text-sm">Hello! Welcome to my world</span>
        </div>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black font-headline text-center max-w-5xl leading-[1.1] tracking-tight mb-12">
          I’m <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff6a2a] via-pink-500 to-purple-600 animate-pulse">Jenny,</span><br/>
          Product Designer
        </h1>
        <div className="relative w-full max-w-4xl flex justify-center mb-16">
          <div className="absolute left-0 top-1/2 -translate-y-1/2 hidden lg:flex items-start gap-4 max-w-[240px] p-5 rounded-3xl bg-white/80 backdrop-blur-xl shadow-[0_20px_40px_rgba(0,0,0,0.05)] border border-white">
            <span className="material-symbols-outlined text-[#ff6a2a] text-3xl" style={{fontVariationSettings: "'FILL' 1"}}>format_quote</span>
            <p className="text-sm font-bold leading-relaxed italic text-gray-800">Jenny’s Design intuition is incredible. She transformed our concept into a world-class product.</p>
          </div>
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-tr from-[#ff6a2a] to-purple-500 rounded-full scale-110 opacity-30 group-hover:opacity-60 transition-opacity blur-xl animate-[spin_8s_linear_infinite]"></div>
            <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-[450px] lg:h-[450px] rounded-full border-[6px] border-white shadow-[0_0_50px_rgba(255,106,42,0.4)] overflow-hidden bg-surface-container-highest cursor-pointer transform group-hover:scale-[1.02] transition-transform duration-500">
              <img className="w-full h-full object-cover" data-alt="professional portrait of a confident female product designer with a friendly smile, warm studio lighting, clean minimal background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB6gYMTeCgR-4JDBD3mfNNN02pyxQFbslxsSKSkcWApJtRCypcoagsWR0qAL0xtyGDrH__wEBHgl5tDLuTOwYktvEwv2d5zeZlZ5483YDTzvmDcfIAsixR1ovL7RJsD1SAVTHXHvVqLpP0slh9EJgeAo2_G7IjLizYMK4yJux_VnvQQCNN8tYDbjjfJRG_JV1ZGjUqLOPQ7omJ10NmvLeYlcePu_WewTJ7Y23F6KqUUn_LcmcxMfpqWYwHjmRx8o94TNh0x38dNGV7x"/>
            </div>
          </div>
          <div className="absolute right-0 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-2 p-6 rounded-3xl bg-white/80 backdrop-blur-xl shadow-[0_20px_40px_rgba(0,0,0,0.05)] border border-white">
            <div className="flex gap-1">
              <span className="material-symbols-outlined text-[#ffae26] text-lg" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
              <span className="material-symbols-outlined text-[#ffae26] text-lg" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
              <span className="material-symbols-outlined text-[#ffae26] text-lg" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
              <span className="material-symbols-outlined text-[#ffae26] text-lg" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
              <span className="material-symbols-outlined text-[#ffae26] text-lg" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
            </div>
            <div className="text-4xl font-black font-headline text-transparent bg-clip-text bg-gradient-to-r from-[#ff6a2a] to-[#ffae26]">10 Years</div>
            <div className="text-xs font-extrabold text-[#ff6a2a] uppercase tracking-widest">Experience</div>
          </div>
        </div>
        <div className="flex flex-col md:flex-row gap-6">
          <button className="px-12 py-5 bg-gradient-to-r from-[#ff6a2a] to-pink-500 text-white rounded-full font-black text-lg hover:scale-110 hover:shadow-[0_0_30px_rgba(255,106,42,0.6)] transition-all duration-300">Portfolio</button>
          <button className="px-12 py-5 rounded-full font-black text-lg border-2 border-[#ff6a2a] text-[#ff6a2a] hover:bg-[#ff6a2a] hover:text-white hover:scale-105 transition-all duration-300 shadow-xl">Hire me</button>
        </div>
      </section>

      {/* Services Section */}
      <section id="service" className="bg-inverse-surface py-32 px-6 rounded-t-[3rem] -mt-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-xl">
              <h2 className="text-4xl md:text-6xl font-black font-headline text-white mb-6">
                My <span className="text-[#ff6a2a]">Services</span>
              </h2>
              <p className="text-white/60 text-lg leading-relaxed">We provide specialized services across product design, ensuring your digital presence is both beautiful and functional.</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group p-8 rounded-xl bg-white/5 border border-white/10 glass hover:bg-white/10 transition-all duration-500">
              <div className="flex justify-between items-start mb-12">
                <span className="text-4xl font-black text-white/10 group-hover:text-[#ff6a2a]/20 transition-colors">01</span>
                <div className="w-12 h-12 rounded-full bg-[#ff6a2a] flex items-center justify-center text-white">
                  <span className="material-symbols-outlined">north_east</span>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">UI/UX Design</h3>
              <p className="text-white/50 mb-8">Creating intuitive digital experiences with a user-centric focus.</p>
              <div className="h-48 rounded-lg overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700">
                <img className="w-full h-full object-cover" data-alt="clean minimalist ui ux dashboard design on a high resolution screen" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBYg5dD58ztFSWzCexKLufganoL8RRO72BdGDkTHhW9Rf-jBDvF_xLKu0d9MAcgimG1d_UNG2C8Ri6-7EEFuL916KH3ouaBVilwcG6L5WXRAgw47owaahye9FdptKVeqZQ635z2wQGVodB-90-XYtBl9x0ohCsrfqCw3-N7bD-O_n2d863MqyQvVxtn6E83l1Dfw0M27as38nclB_ipnCYuBEpuW_Yvc1o0MlERky9NZU8lmPLjOa95b-KvAX9d0O6qJ4M4u0bR20pP"/>
              </div>
            </div>
            <div className="group p-8 rounded-xl bg-white/5 border border-white/10 glass hover:bg-white/10 transition-all duration-500">
              <div className="flex justify-between items-start mb-12">
                <span className="text-4xl font-black text-white/10 group-hover:text-[#ff6a2a]/20 transition-colors">02</span>
                <div className="w-12 h-12 rounded-full bg-[#ff6a2a] flex items-center justify-center text-white">
                  <span className="material-symbols-outlined">north_east</span>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Web Design</h3>
              <p className="text-white/50 mb-8">Modern, responsive websites built with the latest design trends.</p>
              <div className="h-48 rounded-lg overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700">
                <img className="w-full h-full object-cover" data-alt="modern web development code on a laptop screen with aesthetic lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCSGudUqWLYDqf30Lgny-H5khWHUvxM4E2dnPvNKaK-F31uYd02uWqMsNaF4PMBcP3n1d5AkMonOAzpupUQK0WORqUeOUb9wWgBsd7jwarmX5F-xkRJHFIu4KbFWRsBfiDgwUu9UVORsLMzyslpaqEWtETYQhDlHjFEWbh1bI1yY-aHgnmzBd_uwA_jy7VtaVKXchCVwh7xcLZbvu1hBinxKtSO_GF5vXGJtQ1xLhrGLiaspt5Qi1zYo15BuPMk4PNxZE2njV4kjTf8"/>
              </div>
            </div>
            <div className="group p-8 rounded-xl bg-white/5 border border-white/10 glass hover:bg-white/10 transition-all duration-500">
              <div className="flex justify-between items-start mb-12">
                <span className="text-4xl font-black text-white/10 group-hover:text-[#ff6a2a]/20 transition-colors">03</span>
                <div className="w-12 h-12 rounded-full bg-[#ff6a2a] flex items-center justify-center text-white">
                  <span className="material-symbols-outlined">north_east</span>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Landing Page</h3>
              <p className="text-white/50 mb-8">High-converting landing pages that drive business results.</p>
              <div className="h-48 rounded-lg overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700">
                <img className="w-full h-full object-cover" data-alt="vibrant and colorful landing page design layout displayed on a tablet" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDdXjJpjaH5Um6qJu6U3mQeSag6Io19l21Zz0TpKVNixIEZydo3rmBy3eRiHeMR12dP7NSXYTdF62mvZPhNfcxWhw7SedtQbxsOeL22-FUKxRwWx7iH7p9t8QSuduCNbPdf2HRr_-Cgp639FslVvlui28U18te1OqOzpnSt8o6qlylv9cEpZgNi7CBFDFv0Du8TSUi_wvIOGh9ThinXJU7FSb9DPHvNaFRC4mV3GuaM6m5lQgWOuwy8nBlPhnX7XPti42kH2clJGabF"/>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Work Experience Section */}
      <section id="resume" className="py-32 px-6 bg-surface overflow-hidden relative">
        <FloatingDecorations />
        <div className="max-w-4xl mx-auto relative z-10">
          <h2 className="text-4xl md:text-5xl font-black font-headline text-center mb-20">Work <span className="text-[#ff6a2a]">Experience</span></h2>
          <div className="relative">
            <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-1 bg-surface-container-high rounded-full"></div>
            <div className="space-y-24">
              <div className="relative flex items-center justify-between md:flex-row flex-col gap-12">
                <div className="w-full md:w-[42%] text-right">
                  <div className="text-[#ff6a2a] font-black mb-2">2021 - Present</div>
                  <h4 className="text-2xl font-bold mb-1">Cognizant</h4>
                  <p className="text-on-surface-variant font-medium">Senior Product Designer</p>
                </div>
                <div className="absolute left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-white border-4 border-[#ff6a2a] shadow-lg z-10"></div>
                <div className="w-full md:w-[42%]">
                  <p className="text-on-surface-variant text-sm leading-relaxed">Leading design systems for enterprise scale applications, collaborating with global cross-functional teams.</p>
                </div>
              </div>
              <div className="relative flex items-center justify-between md:flex-row-reverse flex-col gap-12">
                <div className="w-full md:w-[42%] text-left">
                  <div className="text-[#ff6a2a] font-black mb-2">2019 - 2021</div>
                  <h4 className="text-2xl font-bold mb-1">Sugee</h4>
                  <p className="text-on-surface-variant font-medium">UI/UX Specialist</p>
                </div>
                <div className="absolute left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-white border-4 border-[#ff6a2a] shadow-lg z-10"></div>
                <div className="w-full md:w-[42%] text-right">
                  <p className="text-on-surface-variant text-sm leading-relaxed">Focused on mobile-first design approaches for real estate technology platforms and customer portals.</p>
                </div>
              </div>
              <div className="relative flex items-center justify-between md:flex-row flex-col gap-12">
                <div className="w-full md:w-[42%] text-right">
                  <div className="text-[#ff6a2a] font-black mb-2">2016 - 2019</div>
                  <h4 className="text-2xl font-bold mb-1">Cinetstox</h4>
                  <p className="text-on-surface-variant font-medium">Visual Designer</p>
                </div>
                <div className="absolute left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-white border-4 border-[#ff6a2a] shadow-lg z-10"></div>
                <div className="w-full md:w-[42%]">
                  <p className="text-on-surface-variant text-sm leading-relaxed">Conceptualizing marketing collateral and brand identity for high-growth fintech startups.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Hire Me */}
      <section id="about" className="py-32 px-6 relative overflow-hidden">
        <FloatingDecorations />
        <div className="max-w-7xl mx-auto bg-surface-container-lowest rounded-xl overflow-hidden shadow-2xl flex flex-col lg:flex-row relative z-10">
          <div className="lg:w-1/2 relative min-h-[500px]">
            <img className="absolute inset-0 w-full h-full object-cover" data-alt="group of creative professionals collaborating in a bright modern office with sticky notes and laptops" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCenRu6kEYvGGuVYEezWOydfQ3dnoxGbyvMjdZ5zxbcKZhpBLW4GQoUvEWFkqfzu6jyVJ95_mpccg5O9wUothvhfm-tuH5kxpJdzYXXwS1f0Si7g96mCA_1uu1hdkGnImj_Bv9W4SbMz2HcEw1rkWKT--wwCnuVyENi3WJ9Sux0l_HQ8t3ahPHE3cRP94uMnnOU1xSOtBCHxk4NfRx0MXRLWGOt8XnJu4Pjo6x5e5zdlBfPH5-rt_jcNxn0NWc2EbYJby-4oe1-ROe0"/>
            <div className="absolute inset-0 bg-gradient-to-r from-primary-container/20 to-transparent"></div>
          </div>
          <div className="lg:w-1/2 p-12 lg:p-24 flex flex-col justify-center">
            <h2 className="text-4xl md:text-5xl font-black font-headline mb-8">Why <span className="text-[#ff6a2a]">Hire me?</span></h2>
            <p className="text-on-surface-variant text-lg leading-relaxed mb-12">I don't just design interfaces; I design business growth. With a Decade of experience, I bring a strategic mindset to every pixel, ensuring your product is as viable as it is beautiful.</p>
            <div className="grid grid-cols-2 gap-8 mb-12">
              <div>
                <div className="text-4xl font-black font-headline text-[#ff6a2a] mb-2">450+</div>
                <div className="text-sm font-bold uppercase tracking-widest text-on-surface-variant">Project Completed</div>
              </div>
              <div>
                <div className="text-4xl font-black font-headline text-[#ff6a2a] mb-2">99%</div>
                <div className="text-sm font-bold uppercase tracking-widest text-on-surface-variant">Happy Clients</div>
              </div>
            </div>
            <button className="w-fit px-12 py-5 bg-[#ff6a2a] text-white rounded-full font-black text-lg hover:scale-105 transition-transform shadow-xl shadow-primary-container/30">Hire me</button>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="project" className="py-32 px-6 relative overflow-hidden">
        <FloatingDecorations />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-black font-headline mb-12">Lets have a look at my <span className="text-[#ff6a2a]">Portfolio</span></h2>
            <div className="flex flex-wrap justify-center gap-4">
              {portfolioTabs.map((tab, idx) => (
                <button
                  key={tab}
                  onClick={() => setPortfolioIndex(idx)}
                  className={`px-8 py-3 rounded-full font-bold transition-all duration-300 ${
                    portfolioIndex === idx 
                      ? 'bg-[#ff6a2a] text-white shadow-lg scale-105' 
                      : 'bg-surface-container hover:bg-surface-container-high text-on-surface'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {portfolioContent[portfolioIndex].map((imgSrc, idx) => (
              <div key={imgSrc} className="group relative rounded-xl overflow-hidden shadow-2xl animate-fade-in animate-duration-500">
                <img className="w-full aspect-[4/3] object-cover group-hover:scale-110 transition-transform duration-700" src={imgSrc} />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-xl flex items-center justify-center border border-white/30 text-white">
                    <span className="material-symbols-outlined text-4xl">north_east</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="contact" className="py-32 px-6 bg-inverse-surface">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-black font-headline text-white text-center mb-20">What My <span className="text-[#ff6a2a]">Clients Say</span></h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white/5 p-8 rounded-xl border border-white/10">
              <div className="flex gap-1 mb-6">
                <span className="material-symbols-outlined text-yellow-500" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                <span className="material-symbols-outlined text-yellow-500" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                <span className="material-symbols-outlined text-yellow-500" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                <span className="material-symbols-outlined text-yellow-500" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                <span className="material-symbols-outlined text-yellow-500" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
              </div>
              <p className="text-white/70 italic mb-8 leading-relaxed">"Jenny completely redefined how we look at user onboarding. Our conversion rates jumped by 40% after her redesign."</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-white/20">
                  <img className="w-full h-full object-cover" data-alt="portrait of a male tech entrepreneur, confident and professional" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA4t2kwECRe25QDdf3NJ_PPbA_8NwqGbJOGtw4J4n38heHUEYuK9dPF-ZldEro0cRruMBEE7-QYRYwAFsQlCVYzCPUkKbUbZsexm497yAlgFtzMLsQQdrX3tk3V2K7XF6sFcdHUM0bWDtYOp4utwjJmEX7naczaOE2i3c3SS3-BKFlPOFKrvkwQFEVciaulYBC7BwlfU1aMrPWZxhIhUdq2qxHTYkqE85yiJhsSePTz00k7qrJCmSKDNtuG1cvdhzN296PvBl1LF3o4"/>
                </div>
                <div>
                  <div className="text-white font-bold">Marcus Thorne</div>
                  <div className="text-white/40 text-sm">CEO at TechStream</div>
                </div>
              </div>
            </div>
            <div className="bg-white/5 p-8 rounded-xl border border-white/10">
              <div className="flex gap-1 mb-6">
                <span className="material-symbols-outlined text-yellow-500" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                <span className="material-symbols-outlined text-yellow-500" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                <span className="material-symbols-outlined text-yellow-500" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                <span className="material-symbols-outlined text-yellow-500" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                <span className="material-symbols-outlined text-yellow-500" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
              </div>
              <p className="text-white/70 italic mb-8 leading-relaxed">"The best designer I've worked with in a decade. Professional, creative, and extremely fast."</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-white/20">
                  <img className="w-full h-full object-cover" data-alt="portrait of a professional female creative director" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCy2OKDAymVYmNXyEw-DB0dnmU8uBVsgkuAFt1uhaGNIWiNlMmXRsP9wLLOt8sTVEFRVQtDzqvbRpIwUNeqAvO8YR20PvKTnOzUf8wFNJ4MA_bHzMn_Zs5TPEuqBC2aUXx5dHtfBUN8pdnaeEytSCEwxQ9JT3qzNncVix8FGNDo1C-R_VzaoVBJrIHiovt7IKIhepZR92TqM6e71-uVgWbvMYqhouMZZ3S-44fpjXJXonGhldk9itlWWPY4a75voULG50Oym-7ZqbWn"/>
                </div>
                <div>
                  <div className="text-white font-bold">Sarah Jenkins</div>
                  <div className="text-white/40 text-sm">Product Manager at FlowUI</div>
                </div>
              </div>
            </div>
            <div className="bg-white/5 p-8 rounded-xl border border-white/10">
              <div className="flex gap-1 mb-6">
                <span className="material-symbols-outlined text-yellow-500" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                <span className="material-symbols-outlined text-yellow-500" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                <span className="material-symbols-outlined text-yellow-500" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                <span className="material-symbols-outlined text-yellow-500" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                <span className="material-symbols-outlined text-yellow-500" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
              </div>
              <p className="text-white/70 italic mb-8 leading-relaxed">"Her attention to detail is unmatched. She delivered a design system that we still use daily."</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-white/20">
                  <img className="w-full h-full object-cover" data-alt="portrait of a young male marketing executive" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDJJZOER27WkQPDAVx6F9qbskTYsWNQcxotJw2Nxtt9qJQUyq7blTr4YK2giNUfl4VcH2DPPFIl6nYwa5oxpqw7Zz4Z4eBvO2VhDoqXFk5jYxVYhzHdLV8AOJPFH1QTDx-C8s4je6XL1XX373dwaxHJcozlVefyuOhEhKvEOzKOVFf7vcQERGrypbneGvydApzeGH0RQdjhsIxt94vJsBTSzj4kZ1aCTSwkhZYj-1qIkNSBrpueDK29zcFnVFsucwOnOUMIBR_-sQaX"/>
                </div>
                <div>
                  <div className="text-white font-bold">David Chen</div>
                  <div className="text-white/40 text-sm">Founder of Lumina</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="cta" className="py-32 px-6 relative overflow-hidden">
        <FloatingDecorations />
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-black font-headline mb-8">Have an Awesome Project Idea? <br/><span className="text-[#ff6a2a]">Let’s Discuss</span></h2>
          <div className="relative max-w-2xl mx-auto mb-12">
            <input className="w-full px-8 py-6 rounded-full bg-surface-container border-none focus:ring-2 focus:ring-[#ff6a2a] text-lg" placeholder="Enter your email address..." type="email"/>
            <button className="absolute right-2 top-2 bottom-2 px-10 bg-[#ff6a2a] text-white rounded-full font-bold hover:bg-[#ff7943] transition-colors">Send</button>
          </div>
          <div className="flex justify-center gap-12 opacity-50">
            <span className="font-bold tracking-widest uppercase text-sm">Design Thinkers</span>
            <span className="font-bold tracking-widest uppercase text-sm">Product Labs</span>
            <span className="font-bold tracking-widest uppercase text-sm">Creative Suite</span>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-32 px-6 bg-surface-container-low relative overflow-hidden">
        <FloatingDecorations />
        <div className="max-w-7xl mx-auto relative z-10">
          <h2 className="text-4xl font-black font-headline mb-16">From my <span className="text-[#ff6a2a]">blog post</span></h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group cursor-pointer">
              <div className="rounded-xl overflow-hidden mb-6 h-64">
                <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" data-alt="close up of code on a screen with high contrast and aesthetic colors" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDdHampGUQ4CkWAy07cAi-6r53Cnrai7u6dwdtJwxDg_UYWgxL-QuIsMuWNe-BTRjfyuhhGOHD2OxViAxzTju10JtSJMYPH__Nr4CZHwmcgtX2sa1ip3zWks3ghpvCgmyWqhkdCkKNcdyg8H80jJb_N8q-4mTzAY20SVpYQdI35y9C1CDEmS9BU7U4ZlYgKWK8p3OqqfZmuiv_LOWjE9WEXDHBy0UJ5zCRiAgEODUHm9Y6zMmjkKpZB2_Mj2vxuzpFLsZhFj_r5hhaq"/>
              </div>
              <div className="flex items-center gap-4 mb-4">
                <span className="px-3 py-1 rounded-full bg-primary-container/20 text-[#ff6a2a] text-xs font-bold uppercase">UI Design</span>
                <span className="text-on-surface-variant text-sm">Oct 12, 2023</span>
              </div>
              <h3 className="text-2xl font-bold group-hover:text-[#ff6a2a] transition-colors leading-tight">Mastering Dynamic Grids in Modern Layouts</h3>
            </div>
            <div className="group cursor-pointer">
              <div className="rounded-xl overflow-hidden mb-6 h-64">
                <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" data-alt="clean workspace with a computer monitor displaying abstract graphics" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA89BMGVYU0JquEHhwPRzbTC04zmIBQz3WpGrQNMM_OCo8sW-UUFwEqy6oPyQrnSi_OnOnE47pv8Seh7lI7SmAyFcbrrbGqpq4rpjRsrrII7qp0VxqVQxuvah7260i3zUVYzkjhuOvmBsaJl2IdFB63Lv8tlhF57Y1oA76YLCtvoBi3Mio8IeZYvDbp-Waes2INg82JP6BxStTnND3o15mYPoWaEp0t2kJg9kMKYsHrIsyEqM0ivDM2rpNWmiv9Ev7KRBNpS3RwNAYE"/>
              </div>
              <div className="flex items-center gap-4 mb-4">
                <span className="px-3 py-1 rounded-full bg-primary-container/20 text-[#ff6a2a] text-xs font-bold uppercase">Strategy</span>
                <span className="text-on-surface-variant text-sm">Oct 05, 2023</span>
              </div>
              <h3 className="text-2xl font-bold group-hover:text-[#ff6a2a] transition-colors leading-tight">Strategic UX: Designing for Retention</h3>
            </div>
            <div className="group cursor-pointer">
              <div className="rounded-xl overflow-hidden mb-6 h-64">
                <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" data-alt="team of people collaborating in a modern office with creative tools" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDYp-m9SOoVM0dSWP-izz9us06a3WNSqNrcRlT5r83tHwz0GZIxMBedEqYtK1W7cKW3DIZPaFyjaxX9jcskiQw8yF0aPiwzrezNCNL87mVe2wTUvOgp4mf3Y2SnqAoNxe1dvjsfcf-cvI2C4b5BfThmh6rzw0fZYTLXmBfzslCcRTv80OpQeVHx8V2kGRMlTUIGywXP62r-jvxVMNjh246uCmsveo07-hh62_2jAeq2aM4nEP9XoCF13NIr8fEGhswouWvDdJy3WJrd"/>
              </div>
              <div className="flex items-center gap-4 mb-4">
                <span className="px-3 py-1 rounded-full bg-primary-container/20 text-[#ff6a2a] text-xs font-bold uppercase">Tips</span>
                <span className="text-on-surface-variant text-sm">Sep 28, 2023</span>
              </div>
              <h3 className="text-2xl font-bold group-hover:text-[#ff6a2a] transition-colors leading-tight">5 Tools Every Product Designer Needs in 2024</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0c0f0f] w-full rounded-t-[3rem] mt-24">
        <div className="w-full max-w-7xl mx-auto px-8 py-16 flex flex-col md:flex-row justify-between">
          <div className="max-w-md">
            <span className="text-3xl font-black text-[#ff6a2a] mb-6 block">3CREA</span>
            <p className="font-['Manrope'] text-sm text-white/60 mb-8 leading-relaxed">We are a boutique design agency specializing in digital transformation through high-end creative solutions.</p>
            <div className="flex gap-4">
              <a className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-[#ff6a2a] transition-colors" href="#">
                <span className="material-symbols-outlined text-sm">public</span>
              </a>
              <a className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-[#ff6a2a] transition-colors" href="#">
                <span className="material-symbols-outlined text-sm">link</span>
              </a>
            </div>
          </div>
          <div className="mt-12 md:mt-0 grid grid-cols-2 gap-12 lg:gap-24">
            <div>
              <h4 className="text-white font-bold mb-6">Quick Links</h4>
              <ul className="space-y-4">
                <li><a className="text-white/60 hover:text-white transition-colors hover:translate-x-1 inline-block duration-200" href="#">About Me</a></li>
                <li><a className="text-white/60 hover:text-white transition-colors hover:translate-x-1 inline-block duration-200" href="#">Services</a></li>
                <li><a className="text-white/60 hover:text-white transition-colors hover:translate-x-1 inline-block duration-200" href="#">Portfolio</a></li>
                <li><a className="text-white/60 hover:text-white transition-colors hover:translate-x-1 inline-block duration-200" href="#">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6">Contact</h4>
              <ul className="space-y-4 font-['Manrope'] text-sm text-white/60">
                <li>hello@3crea.com</li>
                <li>+1 234 567 890</li>
                <li>Los Angeles, CA</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-8 py-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-['Manrope'] text-sm text-white/60">© 2024 3CREA. All rights reserved.</p>
          <div className="flex gap-8">
            <a className="text-white/60 hover:text-[#ff6a2a] text-sm transition-colors" href="#">Privacy Policy</a>
            <a className="text-white/60 hover:text-[#ff6a2a] text-sm transition-colors" href="#">Terms of Service</a>
            <a className="text-white/60 hover:text-[#ff6a2a] text-sm transition-colors" href="#">Cookies</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
