import { motion } from 'framer-motion';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Download, FileText, Eye, Calendar, MapPin, Phone, Mail, Globe } from 'lucide-react';

export function CVSection() {
  const handleDownloadCV = () => {
    // Mock download functionality
    console.log('Downloading CV...');
    alert('CV download started! (This is a demo - actual PDF would be downloaded)');
  };

  const handlePreviewCV = () => {
    // Mock preview functionality
    console.log('Previewing CV...');
    alert('Opening CV preview... (This is a demo - actual PDF viewer would open)');
  };

  return (
    <section id="cv" className="py-20 bg-gradient-to-br from-gray-900 via-black to-blue-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center mb-4">
            <FileText className="h-8 w-8 text-yellow-500 mr-2" />
            <Badge className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
              Professional Resume
            </Badge>
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            Download My <span className="text-yellow-500">Resume</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Get the complete overview of my professional journey, skills, and achievements in a comprehensive PDF format.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* CV Preview Card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card className="bg-gray-900/50 border-gray-700 backdrop-blur-sm overflow-hidden group hover:border-yellow-500/50 transition-all duration-300">
              <div className="relative">
                {/* CV Preview Header */}
                <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 p-6 text-black">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-2xl font-black">Ruben Elisée UM NLEND</h3>
                      <p className="text-lg font-medium opacity-90">UX/UI Designer & Frontend Developer</p>
                    </div>
                    <div className="text-right text-sm">
                      <div className="flex items-center mb-1">
                        <MapPin className="h-3 w-3 mr-1" />
                        Cameroon
                      </div>
                      <div className="flex items-center mb-1">
                        <Phone className="h-3 w-3 mr-1" />
                        +237 652 579 874
                      </div>
                      <div className="flex items-center">
                        <Mail className="h-3 w-3 mr-1" />
                        reliseeumnmlend@gmail.com
                      </div>
                    </div>
                  </div>
                </div>

                {/* CV Preview Content */}
                <CardContent className="p-6 space-y-6">
                  {/* Professional Summary */}
                  <div>
                    <h4 className="text-lg font-medium text-yellow-500 mb-2">Professional Summary</h4>
                    <p className="text-gray-300 text-sm leading-relaxed">
                      Passionate UX/UI Designer and Frontend Developer with 3+ years of experience creating 
                      exceptional digital experiences. Specializing in mobile web branding and modern 
                      frontend technologies...
                    </p>
                  </div>

                  {/* Key Skills Preview */}
                  <div>
                    <h4 className="text-lg font-medium text-yellow-500 mb-3">Core Competencies</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        'UX/UI Design',
                        'React Development',
                        'Mobile Web Design',
                        'Brand Identity',
                        'TypeScript',
                        'Figma Prototyping',
                      ].map((skill) => (
                        <div key={skill} className="flex items-center text-sm text-gray-300">
                          <div className="w-2 h-2 bg-yellow-500 rounded-full mr-2" />
                          {skill}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Experience Preview */}
                  <div>
                    <h4 className="text-lg font-medium text-yellow-500 mb-3">Experience Highlights</h4>
                    <div className="space-y-3">
                      <div className="border-l-2 border-blue-600 pl-4">
                        <div className="text-white font-medium">Senior UX/UI Designer</div>
                        <div className="text-gray-400 text-sm">TechCorp • 2022 - Present</div>
                        <div className="text-gray-300 text-sm mt-1">
                          Led design for mobile-first applications serving 50K+ users...
                        </div>
                      </div>
                      <div className="border-l-2 border-yellow-500 pl-4">
                        <div className="text-white font-medium">Frontend Developer</div>
                        <div className="text-gray-400 text-sm">StartupXYZ • 2021 - 2022</div>
                        <div className="text-gray-300 text-sm mt-1">
                          Developed responsive web applications using React and TypeScript...
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>

                {/* Download Overlay */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  className="absolute inset-0 bg-black/80 flex items-center justify-center backdrop-blur-sm"
                >
                  <div className="text-center">
                    <FileText className="h-16 w-16 text-yellow-500 mx-auto mb-4" />
                    <p className="text-white text-lg font-medium mb-4">Complete Resume Available</p>
                    <Button
                      onClick={handlePreviewCV}
                      variant="outline"
                      className="border-yellow-500 text-yellow-500 hover:bg-yellow-500 hover:text-black"
                    >
                      <Eye className="h-4 w-4 mr-2" />
                      Quick Preview
                    </Button>
                  </div>
                </motion.div>
              </div>
            </Card>
          </motion.div>

          {/* Download Options */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <h3 className="text-3xl font-black text-white">
                Ready to <span className="text-yellow-500">Collaborate?</span>
              </h3>
              <p className="text-gray-300 leading-relaxed">
                Download my comprehensive resume to explore my professional journey, 
                technical expertise, and project portfolio in detail.
              </p>
            </div>

            {/* Download Buttons */}
            <div className="space-y-4">
              <Button
                onClick={handleDownloadCV}
                size="lg"
                className="w-full bg-gradient-to-r from-yellow-500 to-yellow-600 text-black hover:from-yellow-400 hover:to-yellow-500 font-medium group"
              >
                <Download className="h-5 w-5 mr-2 group-hover:animate-bounce" />
                Download Full Resume (PDF)
              </Button>

              <Button
                onClick={handlePreviewCV}
                variant="outline"
                size="lg"
                className="w-full border-blue-500 text-blue-400 hover:bg-blue-500 hover:text-white"
              >
                <Eye className="h-5 w-5 mr-2" />
                Preview Online
              </Button>
            </div>

            {/* Resume Stats */}
            <div className="grid grid-cols-2 gap-4 pt-6 border-t border-gray-700">
              {[
                { icon: Calendar, label: 'Last Updated', value: 'Dec 2024' },
                { icon: FileText, label: 'Pages', value: '2 Pages' },
                { icon: Globe, label: 'Languages', value: 'EN, FR' },
                { icon: Download, label: 'Format', value: 'PDF' },
              ].map(({ icon: Icon, label, value }) => (
                <motion.div
                  key={label}
                  whileHover={{ scale: 1.05 }}
                  className="text-center p-4 bg-gray-800/50 rounded-lg border border-gray-700 hover:border-yellow-500/50 transition-all duration-200"
                >
                  <Icon className="h-6 w-6 text-yellow-500 mx-auto mb-2" />
                  <div className="text-white text-sm font-medium">{value}</div>
                  <div className="text-gray-400 text-xs">{label}</div>
                </motion.div>
              ))}
            </div>

            {/* Contact Info */}
            <Card className="bg-gradient-to-r from-blue-600/10 to-blue-700/10 border-blue-500/30">
              <CardContent className="p-6">
                <h4 className="text-lg font-medium text-white mb-4">Quick Contact</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center text-gray-300">
                    <Mail className="h-4 w-4 text-yellow-500 mr-3" />
                    reliseeumnmlend@gmail.com
                  </div>
                  <div className="flex items-center text-gray-300">
                    <Phone className="h-4 w-4 text-yellow-500 mr-3" />
                    +237 652 579 874
                  </div>
                  <div className="flex items-center text-gray-300">
                    <Globe className="h-4 w-4 text-yellow-500 mr-3" />
                    Available for remote work
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}