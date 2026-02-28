import { useState, useEffect } from 'react';
import { Calendar, MapPin, ExternalLink } from 'lucide-react';
import resumePdf from '../assets/Ranjith kumar R_MERN_6_yrs_exp.pdf';

const Experience = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeTab, setActiveTab] = useState(0);

  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = resumePdf;
    link.download = 'Ranjith_kumar_R_MERN_6_yrs_exp.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    const experienceSection = document.getElementById('experience');
    if (experienceSection) {
      observer.observe(experienceSection);
    }

    return () => observer.disconnect();
  }, []);

  const experiences = [
    {
      company: 'Colan Infotech',
      position: 'Senior Software Engineer',
      duration: '2025 - Present',
      location: 'Chennai, Tamil Nadu, India',
      type: 'Full-time',
      responsibilities: [
        'Developed and maintained web applications using React, Node.js, and MongoDB',
        'Led development of microservices architecture using Node.js and MongoDB',
        'Led development of monorepo using NX',
        'Built responsive React applications with TypeScript and modern tooling',
        'Implemented CI/CD pipelines reducing deployment time by 60%',
        'Mentored junior developers and conducted code reviews'
      ],
      technologies: [
        'React',
        'Node.js',
        'MongoDB',
        'PosgresQl',
        'AWS',
        'NX',
        'TypeScript',
        'husky'
      ],
      achievements: [
        'Increased application performance by 40% through optimization',
        'Successfully delivered 3 major projects ahead of schedule',
        'Awarded as a best performer in the year 2025'
      ]
    },
    {
      company: 'AnAInfo Pvt Ltd',
      position: 'MERN Stack Developer',
      duration: '2023 - 2025',
      location: 'Madurai, Tamil Nadu, India',
      type: 'Full-time',
      responsibilities: [
        'Developed and maintained MERN stack applications for enterprise clients',
        'Integrated third-party APIs and payment gateways',
        'Collaborated with UI/UX designers to implement pixel-perfect designs',
        'Participated in agile development processes and sprint planning'
      ],
      technologies: [
        'React',
        'Express.js',
        'MongoDB',
        'blockchain',
        'web3.js',
        'Redux',
        'Material-UI'
      ],
      achievements: [
        'Reduced page load times by 35% through code optimization',
        'Implemented real-time features using WebSocket technology',
        'Developed and deployed blockchain based applications'
      ]
    },
    {
      company: 'Smartchainers Pvt Ltd.,',
      position: 'Junior Full Stack Developer',
      duration: '2020 - 2023',
      location: 'Chennai, Tamil Nadu, India',
      type: 'Full-time',
      responsibilities: [
        'Built RESTful APIs using Node.js and Express framework',
        'Developed interactive user interfaces with React and Redux',
        'Implemented user authentication and authorization systems',
        'Worked closely with the product team to define technical requirements'
      ],
      technologies: [
        'React',
        'Node.js',
        'MongoDB',
        'web3.js',
        'blockchain',
        'Redux',
        'Bootstrap'
      ],
      achievements: [
        'Successfully launched 2 web applications from concept to production',
        'Contributed to open-source projects and company blog'
      ]
    }
  ];

  const TabButton = ({
    index,
    company,
    isActive,
    onClick
  }: {
    index: number;
    company: string;
    isActive: boolean;
    onClick: () => void;
  }) => (
    <button
      onClick={onClick}
      className={`w-full text-left p-4 rounded-lg transition-all duration-300 ${
        isActive
          ? 'bg-blue-600/20 text-blue-400 border-l-4 border-blue-400'
          : 'text-gray-400 hover:text-white hover:bg-slate-700/50'
      }`}
    >
      <div className="font-medium">{company}</div>
      <div className="text-sm opacity-75">{experiences[index].duration}</div>
    </button>
  );

  const activeExperience = experiences[activeTab];

  return (
    <section id="experience" className="py-20 bg-slate-900">
      <div className="container mx-auto px-6">
        <div
          className={`transition-all duration-1000 ${isVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-10'}`}
        >
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Work{' '}
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Experience
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-cyan-400 mx-auto rounded-full mb-6"></div>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              My professional journey building scalable web applications and
              leading development teams
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Company Tabs */}
            <div className="space-y-2">
              {experiences.map((exp, index) => (
                <TabButton
                  key={index}
                  index={index}
                  company={exp.company}
                  isActive={activeTab === index}
                  onClick={() => setActiveTab(index)}
                />
              ))}
            </div>

            {/* Experience Details */}
            <div className="lg:col-span-2 bg-slate-800/50 p-8 rounded-2xl backdrop-blur-sm">
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-white mb-2">
                  {activeExperience.position}
                </h3>
                <div className="text-blue-400 font-medium text-lg mb-4">
                  @ {activeExperience.company}
                </div>

                <div className="flex flex-wrap gap-4 text-gray-400 mb-6">
                  <div className="flex items-center gap-2">
                    <Calendar size={16} />
                    <span>{activeExperience.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin size={16} />
                    <span>{activeExperience.location}</span>
                  </div>
                  <div className="px-3 py-1 bg-green-600/20 text-green-400 rounded-full text-sm">
                    {activeExperience.type}
                  </div>
                </div>
              </div>

              {/* Responsibilities */}
              <div className="mb-8">
                <h4 className="text-lg font-semibold text-white mb-4">
                  Key Responsibilities
                </h4>
                <ul className="space-y-3">
                  {activeExperience.responsibilities.map((resp, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 text-gray-300"
                    >
                      <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technologies */}
              <div className="mb-8">
                <h4 className="text-lg font-semibold text-white mb-4">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-3">
                  {activeExperience.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-4 py-2 bg-blue-600/20 text-blue-400 rounded-lg text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Achievements */}
              <div>
                <h4 className="text-lg font-semibold text-white mb-4">
                  Key Achievements
                </h4>
                <ul className="space-y-3">
                  {activeExperience.achievements.map((achievement, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 text-gray-300"
                    >
                      <div className="w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0"></div>
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Resume Download */}
          <div className="text-center mt-16">
            <button
              onClick={handleDownloadResume}
              className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg font-semibold hover:shadow-2xl hover:shadow-blue-500/25 transform hover:scale-105 transition-all duration-300"
            >
              <ExternalLink size={20} />
              Download Full Resume
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
