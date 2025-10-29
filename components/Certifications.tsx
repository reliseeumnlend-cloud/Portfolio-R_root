import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Download, Award, Calendar, ExternalLink } from 'lucide-react';

const certifications = [
  {
    id: 1,
    title: 'Google UX Design Professional Certificate',
    issuer: 'Google',
    date: '2023',
    status: 'Completed',
    description: 'Comprehensive UX design methodology and best practices',
    skills: ['User Research', 'Wireframing', 'Prototyping', 'Usability Testing'],
    credentialId: 'GUX-2023-REN-001',
    downloadUrl: '#',
  },
  {
    id: 2,
    title: 'Frontend Web Developer Nanodegree',
    issuer: 'Udacity',
    date: '2023',
    status: 'Completed',
    description: 'Advanced frontend development with modern frameworks',
    skills: ['React', 'TypeScript', 'Responsive Design', 'Performance Optimization'],
    credentialId: 'UD-FWD-2023-789',
    downloadUrl: '#',
  },
  {
    id: 3,
    title: 'Mobile Web Specialist Certification',
    issuer: 'Google Developers',
    date: '2022',
    status: 'Completed',
    description: 'Mobile-first development and progressive web apps',
    skills: ['PWA', 'Mobile Optimization', 'Service Workers', 'Web Performance'],
    credentialId: 'MWS-2022-456',
    downloadUrl: '#',
  },
  {
    id: 4,
    title: 'Brand Identity Design Masterclass',
    issuer: 'Domestika',
    date: '2022',
    status: 'Completed',
    description: 'Complete brand identity creation and visual system design',
    skills: ['Brand Strategy', 'Logo Design', 'Visual Identity', 'Brand Guidelines'],
    credentialId: 'DOM-BID-2022-123',
    downloadUrl: '#',
  },
  {
    id: 5,
    title: 'AWS Cloud Practitioner',
    issuer: 'Amazon Web Services',
    date: '2024',
    status: 'In Progress',
    description: 'Cloud fundamentals and AWS services overview',
    skills: ['Cloud Architecture', 'AWS Services', 'Security', 'Cost Optimization'],
    credentialId: 'Pending',
    downloadUrl: null,
  },
  {
    id: 6,
    title: 'Figma Advanced Prototyping',
    issuer: 'Figma Academy',
    date: '2023',
    status: 'Completed',
    description: 'Advanced prototyping techniques and design systems',
    skills: ['Prototyping', 'Component Libraries', 'Auto Layout', 'Design Tokens'],
    credentialId: 'FIG-AP-2023-567',
    downloadUrl: '#',
  },
];

export function Certifications() {
  const handleDownload = (title: string) => {
    // Mock download functionality
    console.log(`Downloading certificate: ${title}`);
    alert(`Certificate download started: ${title}`);
  };

  const handleViewCredential = (credentialId: string) => {
    // Mock external link functionality
    console.log(`Viewing credential: ${credentialId}`);
    alert(`Opening credential verification: ${credentialId}`);
  };

  return (
    <section id="certifications" className="py-20 bg-black/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center mb-4">
            <Award className="h-8 w-8 text-yellow-500 mr-2" />
            <Badge className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-black">
              Professional Credentials
            </Badge>
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            Certifications & <span className="text-yellow-500">Achievements</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Continuously advancing my expertise through industry-recognized certifications and specialized training programs.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="group"
            >
              <Card className="bg-gray-900/50 border-gray-700 hover:border-yellow-500/50 transition-all duration-300 h-full backdrop-blur-sm">
                <CardHeader className="space-y-3">
                  <div className="flex items-start justify-between">
                    <Badge
                      variant={cert.status === 'Completed' ? 'default' : 'secondary'}
                      className={
                        cert.status === 'Completed'
                          ? 'bg-green-600 text-white'
                          : 'bg-blue-600 text-white'
                      }
                    >
                      {cert.status}
                    </Badge>
                    <div className="flex items-center text-gray-400 text-sm">
                      <Calendar className="h-4 w-4 mr-1" />
                      {cert.date}
                    </div>
                  </div>
                  
                  <CardTitle className="text-white group-hover:text-yellow-500 transition-colors duration-200">
                    {cert.title}
                  </CardTitle>
                  
                  <CardDescription className="text-gray-300">
                    <span className="font-medium text-yellow-500">{cert.issuer}</span>
                    <br />
                    {cert.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-4">
                  {/* Skills */}
                  <div className="space-y-2">
                    <h4 className="text-sm font-medium text-gray-300">Key Skills:</h4>
                    <div className="flex flex-wrap gap-1">
                      {cert.skills.map((skill) => (
                        <Badge
                          key={skill}
                          variant="outline"
                          className="text-xs border-gray-600 text-gray-300 hover:border-yellow-500 hover:text-yellow-500 transition-colors"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Credential ID */}
                  <div className="text-xs text-gray-400">
                    <span className="font-medium">ID:</span> {cert.credentialId}
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 pt-2">
                    {cert.downloadUrl && (
                      <Button
                        onClick={() => handleDownload(cert.title)}
                        size="sm"
                        className="flex-1 bg-gradient-to-r from-yellow-500 to-yellow-600 text-black hover:from-yellow-400 hover:to-yellow-500"
                      >
                        <Download className="h-3 w-3 mr-1" />
                        Download
                      </Button>
                    )}
                    
                    {cert.status === 'Completed' && (
                      <Button
                        onClick={() => handleViewCredential(cert.credentialId)}
                        size="sm"
                        variant="outline"
                        className="border-blue-500 text-blue-400 hover:bg-blue-500 hover:text-white"
                      >
                        <ExternalLink className="h-3 w-3 mr-1" />
                        Verify
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 pt-12 border-t border-gray-700"
        >
          {[
            { label: 'Certifications Completed', value: '5', suffix: '' },
            { label: 'Hours of Training', value: '200', suffix: '+' },
            { label: 'Professional Skills', value: '15', suffix: '+' },
            { label: 'Years Experience', value: '3', suffix: '+' },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center group"
            >
              <div className="text-3xl md:text-4xl font-black text-yellow-500 group-hover:scale-110 transition-transform duration-200">
                {stat.value}{stat.suffix}
              </div>
              <div className="text-sm text-gray-400 mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}