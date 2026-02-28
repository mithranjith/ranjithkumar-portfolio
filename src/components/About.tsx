import { useState, useEffect } from 'react';
import { Code, Database, Globe, Award, Users } from 'lucide-react';

const About = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      observer.observe(aboutSection);
    }

    return () => observer.disconnect();
  }, []);

  const stats = [
    { icon: Code, number: '25+', label: 'Projects Completed' },
    { icon: Users, number: '10+', label: 'Happy Clients' },
    { icon: Award, number: '6+', label: 'Years Experience' },
    { icon: Globe, number: '10+', label: 'Technologies' }
  ];

  return (
    <section id="about" className="py-20 bg-slate-800">
      <div className="container mx-auto px-6">
        <div
          className={`transition-all duration-1000 ${isVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-10'}`}
        >
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              About{' '}
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Me
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-cyan-400 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-16 items-center mb-20">
            {/* Image Placeholder */}
            <div className="relative">
              <div className="w-80 h-80 mx-auto bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500">
                <div className="w-full h-full bg-slate-700 rounded-2xl -translate-x-4 -translate-y-4 flex items-center justify-center">
                  <div className="text-6xl">👨‍💻</div>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="space-y-6">
              <h3 className="text-3xl font-bold text-white mb-6">
                Crafting Digital Experiences
              </h3>
              <p className="text-lg text-gray-300 leading-relaxed">
                I'm a passionate MERN stack developer with over 6+ years of
                experience building scalable web applications. I specialize in
                creating seamless user experiences with modern technologies and
                clean, maintainable code.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                My expertise spans the entire development lifecycle, from
                conceptualization and design to deployment and maintenance. I'm
                committed to staying current with industry trends and best
                practices.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-6">
                <div className="p-4 bg-slate-700/50 rounded-lg hover:bg-slate-700 transition-colors">
                  <Database className="text-blue-400 mb-2" size={32} />
                  <h4 className="text-white font-semibold">Backend</h4>
                  <p className="text-gray-400 text-sm">
                    Node.js, Express, MongoDB, PosgresQl
                  </p>
                </div>
                <div className="p-4 bg-slate-700/50 rounded-lg hover:bg-slate-700 transition-colors">
                  <Code className="text-cyan-400 mb-2" size={32} />
                  <h4 className="text-white font-semibold">Frontend</h4>
                  <p className="text-gray-400 text-sm">
                    React, TypeScript, Tailwind, NX
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map(({ icon: Icon, number, label }, index) => (
              <div
                key={label}
                className={`text-center p-6 bg-slate-700/30 rounded-xl backdrop-blur-sm hover:bg-slate-700/50 transition-all duration-300 transform hover:scale-105 ${
                  isVisible ? 'animate-fade-in-up' : ''
                }`}
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <Icon className="text-blue-400 mx-auto mb-4" size={40} />
                <div className="text-3xl font-bold text-white mb-2">
                  {number}
                </div>
                <div className="text-gray-400 text-sm">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
