

export default function Header() {
  return (
    <div className="pt-6 px-4 md:px-12 w-full flex justify-center">
      <header className="flex items-center justify-between px-2 md:px-8 py-2 bg-background-dark text-white rounded-full shadow-lg w-full max-w-6xl">
        <nav className="flex items-center space-x-6 text-sm font-medium pl-2">
          <a href="#" className="bg-primary text-white px-6 py-2.5 rounded-full shadow-md hover:bg-orange-600 transition-colors">
            Home
          </a>
          <a href="#" className="hover:text-primary transition-colors">About</a>
          <a href="#" className="hover:text-primary transition-colors">Service</a>
        </nav>

        <div className="flex items-center space-x-2 font-bold text-xl tracking-tight cursor-pointer">
          <div className="bg-primary text-white rounded-full w-8 h-8 flex items-center justify-center font-black">
            JC
          </div>
          <span>JCREA</span>
        </div>

        <nav className="flex items-center space-x-6 text-sm font-medium pr-6">
          <a href="#" className="hover:text-primary transition-colors">Resume</a>
          <a href="#" className="hover:text-primary transition-colors">Project</a>
          <a href="#" className="hover:text-primary transition-colors">Contact</a>
        </nav>
      </header>
    </div>
  );
}
