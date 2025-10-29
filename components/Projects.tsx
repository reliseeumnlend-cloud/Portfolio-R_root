import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ExternalLink, Github, Smartphone, Monitor, Palette, Code, Filter } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const projectTypes = [
  { id: 'all', label: 'All Projects', icon: Filter },
  { id: 'mobile', label: 'Mobile Web', icon: Smartphone },
  { id: 'branding', label: 'Branding', icon: Palette },
  { id: 'frontend', label: 'Frontend Dev', icon: Code },
  { id: 'ui-ux', label: 'UI/UX Design', icon: Monitor },
];

const projects = [
  {
    id: 1,
    title: 'EcoCommerce Mobile App',
    description: 'Sustainable shopping platform with AR product visualization and carbon footprint tracking.',
    type: 'mobile',
    status: 'In Development',
    progress: 75,
    technologies: ['React Native', 'TypeScript', 'AR Kit', 'Node.js'],
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBkZXZlbG9wbWVudHxlbnwxfHx8fDE3NTkyNjc5Njl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    features: ['AR Product View', 'Carbon Tracking', 'Social Shopping', 'Offline Mode'],
    timeline: 'Q1 2025',
    github: '#',
    live: null,
  },
  {
    id: 2,
    title: 'FinTech Dashboard Redesign',
    description: 'Complete UI/UX overhaul for a cryptocurrency trading platform with advanced analytics.',
    type: 'ui-ux',
    status: 'Design Phase',
    progress: 60,
    technologies: ['Figma', 'Framer', 'Design System', 'User Research'],
    image: 'https://images.unsplash.com/photo-1610387735653-3af3f9653838?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXNpZ24lMjBicmFuZGluZ3xlbnwxfHx8fDE3NTkzNzczNDJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    features: ['Real-time Charts', 'Dark Theme', 'Responsive Design', 'Accessibility'],
    timeline: 'Q2 2025',
    github: null,
    live: '#',
  },
  {
    id: 3,
    title: 'TechStartup Brand Identity',
    description: 'Complete brand identity system for an AI-powered startup including logo, guidelines, and web presence.',
    type: 'branding',
    status: 'Planning',
    progress: 25,
    technologies: ['Adobe Creative Suite', 'Figma', 'Brand Strategy', 'Web Design'],
    image: 'https://images.unsplash.com/photo-1521391406205-4a6af174a4c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1eCUyMHVpJTIwZGVzaWduJTIwd29ya3NwYWNlfGVufDF8fHx8MTc1OTM3NzM0NHww&ixlib=rb-4.1.0&q=80&w=1080',
    features: ['Logo Design', 'Brand Guidelines', 'Website Design', 'Marketing Materials'],
    timeline: 'Q1 2025',
    github: null,
    live: null,
  },
  {
    id: 4,
    title: 'Progressive Web App Framework',
    description: 'Custom PWA framework for rapid development of mobile-first applications with offline capabilities.',
    type: 'frontend',
    status: 'Beta Testing',
    progress: 90,
    technologies: ['React', 'TypeScript', 'Service Workers', 'Webpack'],
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBkZXZlbG9wbWVudHxlbnwxfHx8fDE3NTkyNjc5Njl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    features: ['Offline Support', 'Push Notifications', 'App Shell', 'Performance Optimized'],
    timeline: 'Q1 2025',
    github: '#',
    live: '#',
  },
  {
    id: 5,
    title: 'HealthTech Mobile Platform',
    description: 'Telemedicine app with video consultations, prescription management, and health tracking.',
    type: 'mobile',
    status: 'Concept',
    progress: 15,
    technologies: ['Flutter', 'Firebase', 'WebRTC', 'ML Kit'],
    image: 'https://images.unsplash.com/photo-1521391406205-4a6af174a4c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1eCUyMHVpJTIwZGVzaWduJTIwd29ya3NwYWNlfGVufDF8fHx8MTc1OTM3NzM0NHww&ixlib=rb-4.1.0&q=80&w=1080',
    features: ['Video Calls', 'Health Records', 'Prescription Tracking', 'Appointment Booking'],
    timeline: 'Q3 2025',
    github: null,
    live: null,
  },
  {
    id: 6,
    title: 'E-learning Platform UI',
    description: 'Modern learning management system with interactive courses, progress tracking, and community features.',
    type: 'ui-ux',
    status: 'User Testing',
    progress: 85,
    technologies: ['Figma', 'Principle', 'User Research', 'Prototyping'],
    image: 'https://images.unsplash.com/photo-1610387735653-3af3f9653838?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXNpZ24lMjBicmFuZGluZ3xlbnwxfHx8fDE3NTkzNzczNDJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    features: ['Course Builder', 'Progress Analytics', 'Discussion Forums', 'Mobile Responsive'],
    timeline: 'Q2 2025',
    github: null,
    live: '#',
  },
];

export function Projects() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.type === activeFilter);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'In Development': return 'bg-blue-600 text-white';
      case 'Design Phase': return 'bg-purple-600 text-white';
      case 'Planning': return 'bg-orange-600 text-white';
      case 'Beta Testing': return 'bg-green-600 text-white';
      case 'Concept': return 'bg-gray-600 text-white';
      case 'User Testing': return 'bg-yellow-600 text-black';
      default: return 'bg-gray-600 text-white';
    }
  };

  return (
    <section id="projects" className="py-20 bg-black/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center mb-4">
            <Code className="h-8 w-8 text-yellow-500 mr-2" />
            <Badge className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
              Upcoming Projects
            </Badge>
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            Projects in <span className="text-yellow-500">Development</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Explore my current and upcoming projects showcasing innovative solutions in mobile web development and branding.
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {projectTypes.map(({ id, label, icon: Icon }) => (
            <Button
              key={id}
              onClick={() => setActiveFilter(id)}
              variant={activeFilter === id ? 'default' : 'outline'}
              className={`group ${
                activeFilter === id
                  ? 'bg-gradient-to-r from-yellow-500 to-yellow-600 text-black'
                  : 'border-gray-600 text-gray-300 hover:border-yellow-500 hover:text-yellow-500'
              }`}
            >
              <Icon className="h-4 w-4 mr-2" />
              {label}
            </Button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                onHoverStart={() => setHoveredProject(project.id)}
                onHoverEnd={() => setHoveredProject(null)}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group"
              >
                <Card className="bg-gray-900/50 border-gray-700 hover:border-yellow-500/50 transition-all duration-300 h-full backdrop-blur-sm overflow-hidden">
                  {/* Project Image */}
                  <div className="relative h-48 overflow-hidden">
                    <ImageWithFallback
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    
                    {/* Overlay with links */}
                    <AnimatePresence>
                      {hoveredProject === project.id && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="absolute inset-0 bg-black/70 flex items-center justify-center space-x-4"
                        >
                          {project.github && (
                            <Button
                              size="sm"
                              variant="outline"
                              className="border-white text-white hover:bg-white hover:text-black"
                            >
                              <Github className="h-4 w-4 mr-1" />
                              Code
                            </Button>
                          )}
                          {project.live && (
                            <Button
                              size="sm"
                              className="bg-yellow-500 text-black hover:bg-yellow-400"
                            >
                              <ExternalLink className="h-4 w-4 mr-1" />
                              Demo
                            </Button>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Status Badge */}
                    <div className="absolute top-3 left-3">
                      <Badge className={getStatusColor(project.status)}>
                        {project.status}
                      </Badge>
                    </div>

                    {/* Progress Bar */}
                    <div className="absolute bottom-0 left-0 right-0 bg-black/50 p-2">
                      <div className="flex items-center justify-between text-xs text-white mb-1">
                        <span>Progress</span>
                        <span>{project.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-1">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${project.progress}%` }}
                          transition={{ duration: 1, delay: 0.5 }}
                          viewport={{ once: true }}
                          className="bg-gradient-to-r from-yellow-500 to-yellow-600 h-1 rounded-full"
                        />
                      </div>
                    </div>
                  </div>

                  <CardHeader className="space-y-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-white group-hover:text-yellow-500 transition-colors duration-200">
                        {project.title}
                      </CardTitle>
                      <Badge variant="outline" className="text-xs border-gray-600 text-gray-400">
                        {project.timeline}
                      </Badge>
                    </div>
                    
                    <CardDescription className="text-gray-300 line-clamp-2">
                      {project.description}
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    {/* Technologies */}
                    <div className="space-y-2">
                      <h4 className="text-sm font-medium text-gray-300">Technologies:</h4>
                      <div className="flex flex-wrap gap-1">
                        {project.technologies.map((tech) => (
                          <Badge
                            key={tech}
                            variant="outline"
                            className="text-xs border-gray-600 text-gray-300 hover:border-yellow-500 hover:text-yellow-500 transition-colors"
                          >
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Key Features */}
                    <div className="space-y-2">
                      <h4 className="text-sm font-medium text-gray-300">Key Features:</h4>
                      <div className="grid grid-cols-2 gap-1 text-xs text-gray-400">
                        {project.features.map((feature) => (
                          <div key={feature} className="flex items-center">
                            <div className="w-1 h-1 bg-yellow-500 rounded-full mr-2" />
                            {feature}
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-16 pt-12 border-t border-gray-700"
        >
          <h3 className="text-2xl font-black text-white mb-4">
            Interested in <span className="text-yellow-500">Collaborating?</span>
          </h3>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            I'm always open to discussing new projects and opportunities. 
            Let's create something amazing together!
          </p>
          <Button
            size="lg"
            className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-black hover:from-yellow-400 hover:to-yellow-500 font-medium"
            onClick={() => document.getElementById('testimonials')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Get In Touch
            <ExternalLink className="ml-2 h-4 w-4" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}