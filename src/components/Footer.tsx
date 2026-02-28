import { Heart, ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 border-t border-slate-700">
      <div className="container mx-auto px-6 py-12">
        <div className="flex flex-col items-center justify-center text-center">
          {/* Back to Top */}
          <button
            onClick={scrollToTop}
            className="mb-8 p-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 hover:scale-110 transition-all duration-300 cursor-pointer"
            aria-label="Back to top"
          >
            <ArrowUp size={24} />
          </button>

          {/* Logo/Brand */}
          <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-4">
            Ranjithkumar
          </div>

          {/* Description */}
          <p className="text-gray-400 mb-8 max-w-md">
            MERN Stack Developer passionate about creating exceptional web
            experiences. Let's build something amazing together.
          </p>

          {/* Quick Links */}
          <div className="flex flex-wrap justify-center gap-8 mb-8 text-sm">
            {['About', 'Skills', 'Projects', 'Experience', 'Contact'].map(
              (link) => (
                <button
                  key={link}
                  onClick={() => {
                    const element = document.getElementById(link.toLowerCase());
                    if (element) element.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="text-gray-400 hover:text-blue-400 transition-colors cursor-pointer hover:scale-105 transform duration-200"
                >
                  {link}
                </button>
              )
            )}
          </div>

          {/* Divider */}
          <div className="w-full h-px bg-gradient-to-r from-transparent via-slate-600 to-transparent mb-8"></div>

          {/* Copyright */}
          <div className="flex items-center gap-2 text-gray-400 text-sm">
            <span>© {new Date().getFullYear()} Made with</span>
            <Heart size={16} className="text-red-400 animate-pulse" />
            <span>by Ranjithkumar. All rights reserved.</span>
          </div>

          {/* Tech Stack Credit */}
          <p className="text-gray-500 text-xs mt-2">
            Built with React, TypeScript & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
