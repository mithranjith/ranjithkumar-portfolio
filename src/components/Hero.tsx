import { useState, useEffect } from 'react';
import { ChevronDown, Linkedin, Mail, Download } from 'lucide-react';
import resumePdf from '../assets/Ranjith kumar R_MERN_6_yrs_exp.pdf';

const Hero = () => {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const roles = [
    'MERN Stack Developer',
    'Full Stack Engineer',
    'React Specialist',
    'Node.js Expert',
    'MongoDB Developer'
  ];

  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = resumePdf;
    link.download = 'Ranjith_kumar_R_MERN_6_yrs_exp.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  useEffect(() => {
    const currentRole = roles[currentIndex];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (displayText !== currentRole) {
            setDisplayText(currentRole.substring(0, displayText.length + 1));
          } else {
            setTimeout(() => setIsDeleting(true), 1500);
          }
        } else {
          if (displayText === '') {
            setIsDeleting(false);
            setCurrentIndex((prevIndex) => (prevIndex + 1) % roles.length);
          } else {
            setDisplayText(currentRole.substring(0, displayText.length - 1));
          }
        }
      },
      isDeleting ? 50 : 100
    );

    return () => clearTimeout(timeout);
  }, [displayText, currentIndex, isDeleting, roles]);

  const scrollToAbout = () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900"
    >
      {/* Animated Background Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-blue-400/30 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="animate-fade-in-up">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Hi, I'm{' '}
            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-600 bg-clip-text text-transparent animate-gradient">
              Ranjithkumar
            </span>
          </h1>

          <div className="h-16 mb-8">
            <h2 className="text-2xl md:text-4xl font-light text-gray-300">
              {displayText}
              <span className="animate-blink">|</span>
            </h2>
          </div>

          <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
            Senior Full Stack Developer with 6+ years of experience specializing
            in JavaScript ecosystems and modern web technologies. Proven
            expertise in building scalable digital platforms, implementing
            micro-services architecture, and delivering high-performance
            applications in fast-paced development environments. Strong
            background in RESTful API development, cloud integration, and
            cross-functional team collaboration.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
            <button
              onClick={handleDownloadResume}
              className="group px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg font-semibold hover:shadow-2xl hover:shadow-blue-500/25 transform hover:scale-105 transition-all duration-300 cursor-pointer"
            >
              <div className="flex items-center justify-center space-x-2">
                <Download size={20} />
                <span>Download Resume</span>
              </div>
            </button>

            <button
              onClick={scrollToAbout}
              className="group px-8 py-4 border-2 border-blue-400 text-blue-400 rounded-lg font-semibold hover:bg-blue-400 hover:text-white transform hover:scale-105 transition-all duration-300 cursor-pointer"
            >
              View My Work
            </button>
          </div>

          {/* Social Links */}
          <div className="flex justify-center space-x-6 mb-12">
            {[
              {
                icon: Linkedin,
                href: 'https://www.linkedin.com/in/mithranjith/',
                label: 'LinkedIn'
              },
              {
                icon: Mail,
                href: 'mailto:mithranjithkumar@gmail.com',
                label: 'Email'
              }
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                className="p-3 text-gray-400 hover:text-blue-400 hover:scale-110 transition-all duration-300 hover:bg-blue-400/10 rounded-lg cursor-pointer"
                aria-label={label}
              >
                <Icon size={24} />
              </a>
            ))}
          </div>

          {/* Scroll Indicator */}
          <button
            onClick={scrollToAbout}
            className="animate-bounce hover:text-blue-400 transition-colors cursor-pointer hover:scale-110 transform duration-300"
          >
            <ChevronDown size={32} className="mx-auto text-gray-400" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
