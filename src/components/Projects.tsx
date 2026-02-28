import { useState, useEffect } from 'react';
import { ExternalLink, Github, Eye } from 'lucide-react';

const Projects = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    const projectsSection = document.getElementById('projects');
    if (projectsSection) {
      observer.observe(projectsSection);
    }

    return () => observer.disconnect();
  }, []);

  const projects = [
    {
      id: 1,
      title: 'Awal ERP',
      description:
        'Multi-module ERP system delivered in an Nx monorepo architecture. Built HRMS and IT Admin modules with React (Vite) frontend and a mixed backend stack (.NET + Node.js) backed by PostgreSQL, focusing on secure role-based access, configurable workflows, and seamless module integration. Period: 7 months | Team size: 10 | Role: Module Lead (HRMS, IT Admin).',
      image:
        'https://images.pexels.com/photos/6801643/pexels-photo-6801643.jpeg',
      tech: ['Nx', 'React', 'Vite', '.NET', 'Node.js', 'PostgreSQL'],
      category: 'fullstack',
      github: '#',
      demo: '#'
    },
    {
      id: 2,
      title: 'Enjoy Rent',
      description:
        'Car rental platform enabling end-to-end booking flows, vehicle discovery, and checkout with dual payment options (fiat and cryptocurrency). Implemented the UI and backend services using React and Node.js, with an emphasis on reliability, user experience, and payment flow validation. Period: 4 months | Team size: 1.',
      image:
        'https://images.pexels.com/photos/8112169/pexels-photo-8112169.jpeg',
      tech: ['React', 'Node.js', 'Payments (Fiat/Crypto)'],
      category: 'fullstack',
      github: '#',
      demo: '#'
    },
    {
      id: 3,
      title: 'BHN',
      description:
        'Delivery tracking application built with React and Node.js, providing shipment visibility and status updates across the delivery lifecycle. Contributed to responsive UI development, API integration, and production-ready screens aligned with product requirements. Period: 4 months | Team size: 5 | Role: React.js Developer.',
      image:
        'https://images.pexels.com/photos/6995133/pexels-photo-6995133.jpeg',
      tech: ['React', 'Node.js', 'REST APIs'],
      category: 'frontend',
      github: '#',
      demo: '#'
    },
    {
      id: 4,
      title: 'The Avenue Market',
      description:
        'NFT marketplace enabling users to list assets, place offers, and stake NFTs using cryptocurrency. Built and integrated key marketplace flows across React and Node.js, focusing on transaction-safe UX and clean integration with blockchain-related services. Period: 5 months | Team size: 3 | Role: Frontend & Backend Developer.',
      image:
        'https://images.pexels.com/photos/7876503/pexels-photo-7876503.jpeg',
      tech: ['React', 'Node.js', 'Web3/Crypto'],
      category: 'fullstack',
      github: '#',
      demo: '#'
    },
    {
      id: 5,
      title: 'OktoChain Explorer',
      description:
        'Blockchain explorer web application for monitoring blocks and transactions with searchable, structured views. Worked across frontend and backend to deliver data retrieval, presentation, and navigation patterns for chain activity insights. Period: 3 months | Team size: 4 | Role: Frontend & Backend Developer.',
      image:
        'https://images.pexels.com/photos/4508751/pexels-photo-4508751.jpeg',
      tech: ['React', 'Node.js', 'Blockchain'],
      category: 'fullstack',
      github: '#',
      demo: '#'
    },
    {
      id: 6,
      title: 'Ejade',
      description:
        'Community-focused social media application with a Flutter client and Node.js backend. Owned backend development for core social features, APIs, and data handling with an emphasis on performance, scalability, and secure access patterns. Period: 4 months | Team size: 3 | Role: Backend Developer.',
      image:
        'https://images.pexels.com/photos/4350217/pexels-photo-4350217.jpeg',
      tech: ['Node.js', 'Flutter', 'REST APIs'],
      category: 'backend',
      github: '#',
      demo: '#'
    }
  ];

  const filters = [
    { id: 'all', label: 'All Projects' },
    { id: 'fullstack', label: 'Full Stack' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'backend', label: 'Backend' }
  ];

  const filteredProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <section id="projects" className="py-20 bg-slate-800">
      <div className="container mx-auto px-6">
        <div
          className={`transition-all duration-1000 ${isVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-10'}`}
        >
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Featured{' '}
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Projects
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-cyan-400 mx-auto rounded-full mb-6"></div>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              A showcase of my recent work spanning full-stack applications,
              APIs, and interactive frontends
            </p>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {filters.map(({ id, label }) => (
              <button
                key={id}
                onClick={() => setActiveFilter(id)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  activeFilter === id
                    ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg'
                    : 'bg-slate-700 text-gray-300 hover:bg-slate-600 hover:text-white'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <div
                key={project.id}
                className={`group bg-slate-700/30 rounded-2xl overflow-hidden backdrop-blur-sm hover:bg-slate-700/50 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/10 ${
                  isVisible ? 'animate-fade-in-up' : ''
                }`}
                style={{ animationDelay: `${index * 150}ms` }}
              >
                {/* Project Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-4 left-4 right-4 flex gap-2">
                      <button className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors cursor-pointer hover:scale-110 transform duration-200">
                        <Eye size={18} />
                      </button>
                      <button className="p-2 bg-slate-600 text-white rounded-lg hover:bg-slate-700 transition-colors cursor-pointer hover:scale-110 transform duration-200">
                        <Github size={18} />
                      </button>
                      <button className="p-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors cursor-pointer hover:scale-110 transform duration-200">
                        <ExternalLink size={18} />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Project Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-blue-600/20 text-blue-400 rounded-full text-sm font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
