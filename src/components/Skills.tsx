/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useEffect } from 'react';

const Skills = () => {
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

    const skillsSection = document.getElementById('skills');
    if (skillsSection) {
      observer.observe(skillsSection);
    }

    return () => observer.disconnect();
  }, []);

  const skillCategories = [
    {
      title: 'Frontend',
      skills: [
        { name: 'React', level: 95, color: 'from-blue-500 to-cyan-500' },
        { name: 'TypeScript', level: 90, color: 'from-blue-600 to-indigo-600' },
        { name: 'NX', level: 75, color: 'from-gray-600 to-gray-800' },
        { name: 'Tailwind CSS', level: 92, color: 'from-teal-500 to-cyan-500' },
        { name: 'Material-UI', level: 80, color: 'from-purple-500 to-pink-500' }
      ]
    },
    {
      title: 'Backend',
      skills: [
        { name: 'Node.js', level: 93, color: 'from-green-500 to-emerald-500' },
        { name: 'Express.js', level: 90, color: 'from-gray-500 to-slate-600' },
        { name: 'MongoDB', level: 88, color: 'from-green-600 to-green-800' },
        { name: 'PosgresQl', level: 85, color: 'from-green-600 to-green-800' },
        {
          name: 'RESTful APIs',
          level: 95,
          color: 'from-purple-500 to-pink-500'
        },
        { name: 'Web3.js', level: 80, color: 'from-purple-500 to-pink-500' },
        { name: 'Blockchain', level: 80, color: 'from-purple-500 to-pink-500' }
      ]
    },
    {
      title: 'Tools & Others',
      skills: [
        { name: 'Git/GitHub', level: 92, color: 'from-orange-500 to-red-500' },
        { name: 'AWS', level: 75, color: 'from-yellow-500 to-orange-500' },
        { name: 'husky', level: 80, color: 'from-purple-500 to-pink-500' }
      ]
    }
  ];

  const SkillBar = ({
    skill,
    index,
    categoryIndex
  }: {
    skill: any;
    index: number;
    categoryIndex: number;
  }) => {
    const [width, setWidth] = useState(0);

    useEffect(() => {
      if (isVisible) {
        const timer = setTimeout(
          () => {
            setWidth(skill.level);
          },
          categoryIndex * 200 + index * 100
        );

        return () => clearTimeout(timer);
      }
    }, [isVisible, skill.level, index, categoryIndex]);

    return (
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <span className="text-white font-medium">{skill.name}</span>
          <span className="text-gray-400 text-sm">{skill.level}%</span>
        </div>
        <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
          <div
            className={`h-full bg-gradient-to-r ${skill.color} rounded-full transition-all duration-1000 ease-out relative`}
            style={{ width: `${width}%` }}
          >
            <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section id="skills" className="py-20 bg-slate-900">
      <div className="container mx-auto px-6">
        <div
          className={`transition-all duration-1000 ${isVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-10'}`}
        >
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Technical{' '}
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Skills
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-cyan-400 mx-auto rounded-full mb-6"></div>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Proficient in modern web technologies with a focus on performance,
              scalability, and user experience
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {skillCategories.map((category, categoryIndex) => (
              <div
                key={category.title}
                className={`bg-slate-800/50 p-8 rounded-2xl backdrop-blur-sm hover:bg-slate-800/70 transition-all duration-500 transform hover:scale-105 ${
                  isVisible ? 'animate-fade-in-up' : ''
                }`}
                style={{ animationDelay: `${categoryIndex * 200}ms` }}
              >
                <h3 className="text-2xl font-bold text-white mb-8 text-center">
                  {category.title}
                </h3>
                <div className="space-y-6">
                  {category.skills.map((skill, index) => (
                    <SkillBar
                      key={skill.name}
                      skill={skill}
                      index={index}
                      categoryIndex={categoryIndex}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Technology Icons */}
          <div className="mt-20 text-center">
            <h3 className="text-2xl font-bold text-white mb-12">
              Technologies I Work With
            </h3>
            <div className="flex flex-wrap justify-center gap-8">
              {['⚛️', '📘', '🟢', '🛣️', '🍃', '🐘', '🌿', '☁️'].map(
                (emoji, index) => (
                  <div
                    key={index}
                    className={`w-16 h-16 bg-slate-700/50 rounded-xl flex items-center justify-center text-2xl hover:bg-slate-700 hover:scale-110 transition-all duration-300 cursor-pointer ${
                      isVisible ? 'animate-bounce' : ''
                    }`}
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    {emoji}
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
