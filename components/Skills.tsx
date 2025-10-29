import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { 
  Smartphone, 
  Monitor, 
  Palette, 
  Code, 
  Zap, 
  Users, 
  Target, 
  Award,
  Layers,
  Cpu,
  Globe,
  Rocket
} from 'lucide-react';

const skillCategories = [
  {
    id: 'mobile-web',
    title: 'Mobile Web Expertise',
    icon: Smartphone,
    color: 'from-blue-500 to-blue-600',
    description: 'Specialized in creating responsive, mobile-first web experiences',
    skills: [
      { name: 'Progressive Web Apps', level: 95, category: 'PWA' },
      { name: 'Mobile-First Design', level: 98, category: 'Design' },
      { name: 'Touch Interactions', level: 90, category: 'UX' },
      { name: 'Performance Optimization', level: 92, category: 'Tech' },
      { name: 'Cross-Platform Compatibility', level: 88, category: 'Tech' },
    ]
  },
  {
    id: 'branding',
    title: 'Branding & Identity',
    icon: Palette,
    color: 'from-yellow-500 to-yellow-600',
    description: 'Creating cohesive brand experiences across digital platforms',
    skills: [
      { name: 'Visual Identity Design', level: 95, category: 'Design' },
      { name: 'Brand Strategy', level: 85, category: 'Strategy' },
      { name: 'Logo Design', level: 90, category: 'Design' },
      { name: 'Brand Guidelines', level: 92, category: 'Documentation' },
      { name: 'Marketing Materials', level: 88, category: 'Design' },
    ]
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    icon: Code,
    color: 'from-purple-500 to-purple-600',
    description: 'Modern frontend technologies and frameworks',
    skills: [
      { name: 'React/Next.js', level: 95, category: 'Framework' },
      { name: 'TypeScript', level: 90, category: 'Language' },
      { name: 'Tailwind CSS', level: 98, category: 'Styling' },
      { name: 'JavaScript ES6+', level: 92, category: 'Language' },
      { name: 'State Management', level: 85, category: 'Architecture' },
    ]
  },
  {
    id: 'ux-ui',
    title: 'UX/UI Design',
    icon: Monitor,
    color: 'from-green-500 to-green-600',
    description: 'User-centered design approach and interface creation',
    skills: [
      { name: 'User Research', level: 88, category: 'Research' },
      { name: 'Wireframing', level: 95, category: 'Design' },
      { name: 'Prototyping', level: 92, category: 'Design' },
      { name: 'Figma/Design Tools', level: 98, category: 'Tools' },
      { name: 'Usability Testing', level: 85, category: 'Testing' },
    ]
  }
];

const techStack = [
  { name: 'React', level: 95, category: 'Frontend' },
  { name: 'TypeScript', level: 90, category: 'Language' },
  { name: 'Next.js', level: 88, category: 'Framework' },
  { name: 'Tailwind CSS', level: 98, category: 'Styling' },
  { name: 'Figma', level: 95, category: 'Design' },
  { name: 'Node.js', level: 80, category: 'Backend' },
  { name: 'Git/GitHub', level: 92, category: 'Tools' },
  { name: 'Responsive Design', level: 98, category: 'Design' },
];

const softSkills = [
  { name: 'Communication', level: 95, icon: Users },
  { name: 'Problem Solving', level: 92, icon: Target },
  { name: 'Project Management', level: 88, icon: Rocket },
  { name: 'Team Collaboration', level: 90, icon: Users },
  { name: 'Creativity', level: 95, icon: Palette },
  { name: 'Adaptability', level: 90, icon: Zap },
];

export function Skills() {
  const getSkillColor = (level: number) => {
    if (level >= 90) return 'bg-gradient-to-r from-green-500 to-green-600';
    if (level >= 80) return 'bg-gradient-to-r from-yellow-500 to-yellow-600';
    if (level >= 70) return 'bg-gradient-to-r from-orange-500 to-orange-600';
    return 'bg-gradient-to-r from-red-500 to-red-600';
  };

  return (
    <section id="skills" className="py-20 bg-black/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center mb-4">
            <Layers className="h-8 w-8 text-yellow-500 mr-2" />
            <Badge className="bg-gradient-to-r from-purple-600 to-purple-700 text-white">
              Skills Matrix
            </Badge>
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            Technical <span className="text-yellow-500">Expertise</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            A comprehensive overview of my skills in mobile web development, branding, and user experience design.
          </p>
        </motion.div>

        {/* Main Skill Categories */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="group"
            >
              <Card className="bg-gray-900/50 border-gray-700 hover:border-yellow-500/50 transition-all duration-300 h-full backdrop-blur-sm">
                <CardHeader className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <div className={`p-3 rounded-lg bg-gradient-to-r ${category.color}`}>
                      <category.icon className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-white group-hover:text-yellow-500 transition-colors duration-200">
                        {category.title}
                      </CardTitle>
                      <p className="text-gray-400 text-sm">{category.description}</p>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: (index * 0.1) + (skillIndex * 0.05) }}
                      viewport={{ once: true }}
                      className="space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-white text-sm font-medium">{skill.name}</span>
                        <div className="flex items-center space-x-2">
                          <Badge
                            variant="outline"
                            className="text-xs border-gray-600 text-gray-400"
                          >
                            {skill.category}
                          </Badge>
                          <span className="text-yellow-500 text-sm font-medium">{skill.level}%</span>
                        </div>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          transition={{ duration: 1, delay: (index * 0.1) + (skillIndex * 0.1) }}
                          viewport={{ once: true }}
                          className={`h-2 rounded-full ${getSkillColor(skill.level)}`}
                        />
                      </div>
                    </motion.div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Tech Stack Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <Cpu className="h-6 w-6 text-yellow-500 mr-2" />
              <Badge className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
                Technology Stack
              </Badge>
            </div>
            <h3 className="text-3xl font-black text-white mb-2">
              Tools & <span className="text-yellow-500">Technologies</span>
            </h3>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {techStack.map((tech, index) => (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -2 }}
                className="group"
              >
                <Card className="bg-gray-900/30 border-gray-700 hover:border-yellow-500/50 transition-all duration-300">
                  <CardContent className="p-4 text-center">
                    <h4 className="text-white font-medium mb-2 group-hover:text-yellow-500 transition-colors">
                      {tech.name}
                    </h4>
                    <Badge
                      variant="outline"
                      className="text-xs border-gray-600 text-gray-400 mb-3"
                    >
                      {tech.category}
                    </Badge>
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs">
                        <span className="text-gray-400">Proficiency</span>
                        <span className="text-yellow-500 font-medium">{tech.level}%</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-1.5">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${tech.level}%` }}
                          transition={{ duration: 1, delay: index * 0.1 }}
                          viewport={{ once: true }}
                          className={`h-1.5 rounded-full ${getSkillColor(tech.level)}`}
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Soft Skills */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <Globe className="h-6 w-6 text-yellow-500 mr-2" />
              <Badge className="bg-gradient-to-r from-green-600 to-green-700 text-white">
                Professional Skills
              </Badge>
            </div>
            <h3 className="text-3xl font-black text-white mb-2">
              Soft Skills & <span className="text-yellow-500">Capabilities</span>
            </h3>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {softSkills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                className="group text-center"
              >
                <Card className="bg-gray-900/30 border-gray-700 hover:border-yellow-500/50 transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-lg mb-4 group-hover:scale-110 transition-transform duration-200">
                      <skill.icon className="h-6 w-6 text-black" />
                    </div>
                    <h4 className="text-white font-medium mb-3 group-hover:text-yellow-500 transition-colors">
                      {skill.name}
                    </h4>
                    <div className="space-y-2">
                      <div className="text-2xl font-black text-yellow-500">
                        {skill.level}%
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          transition={{ duration: 1, delay: index * 0.2 }}
                          viewport={{ once: true }}
                          className="bg-gradient-to-r from-yellow-500 to-yellow-600 h-2 rounded-full"
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Summary Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-12 border-t border-gray-700"
        >
          {[
            { icon: Award, label: 'Years Experience', value: '3', suffix: '+' },
            { icon: Code, label: 'Technologies Mastered', value: '15', suffix: '+' },
            { icon: Target, label: 'Successful Projects', value: '25', suffix: '+' },
            { icon: Rocket, label: 'Client Satisfaction', value: '98', suffix: '%' },
          ].map(({ icon: Icon, label, value, suffix }, index) => (
            <motion.div
              key={label}
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center group"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-full mb-4 group-hover:scale-110 transition-transform duration-200">
                <Icon className="h-8 w-8 text-black" />
              </div>
              <div className="text-3xl md:text-4xl font-black text-yellow-500 group-hover:scale-110 transition-transform duration-200">
                {value}{suffix}
              </div>
              <div className="text-sm text-gray-400 mt-1">{label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}