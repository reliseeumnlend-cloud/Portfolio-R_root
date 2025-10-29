import { motion } from 'framer-motion';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Separator } from './ui/separator';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Linkedin, 
  Github, 
  Twitter, 
  Instagram,
  Heart,
  ArrowUp,
  Globe,
  Download
} from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const quickLinks = [
    { label: 'About', href: '#hero' },
    { label: 'Certifications', href: '#certifications' },
    { label: 'Resume', href: '#cv' },
    { label: 'Projects', href: '#projects' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'Skills', href: '#skills' },
  ];

  const services = [
    'UX/UI Design',
    'Frontend Development',
    'Mobile Web Design',
    'Brand Identity',
    'Progressive Web Apps',
    'Design Systems',
  ];

  const socialLinks = [
    { icon: Linkedin, href: 'https://linkedin.com/in/reliseeumnmlend', label: 'LinkedIn', color: 'hover:text-blue-400' },
    { icon: Github, href: 'https://github.com/reliseeumnmlend', label: 'GitHub', color: 'hover:text-gray-300' },
    { icon: Twitter, href: 'https://twitter.com/reliseeumnmlend', label: 'Twitter', color: 'hover:text-blue-400' },
    { icon: Instagram, href: 'https://instagram.com/reliseeumnmlend', label: 'Instagram', color: 'hover:text-pink-400' },
  ];

  const contactInfo = [
    { icon: Mail, label: 'reliseeumnmlend@gmail.com', href: 'mailto:reliseeumnmlend@gmail.com' },
    { icon: Phone, label: '+237 652 579 874', href: 'tel:+237652579874' },
    { icon: MapPin, label: 'Cameroon', href: null },
    { icon: Globe, label: 'Available Worldwide', href: null },
  ];

  return (
    <footer className="bg-black border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Brand Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="lg:col-span-1 space-y-6"
            >
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="text-2xl font-black text-white">
                    R<span className="text-yellow-500">.</span>
                  </div>
                  <Badge className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-black">
                    Branding Specialist
                  </Badge>
                </div>
                <h3 className="text-xl font-black text-white">
                  Ruben Elisée <span className="text-yellow-500">UM NLEND</span>
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  UX/UI Designer & Frontend Developer specializing in Mobile Web Branding. 
                  Creating exceptional digital experiences that convert and captivate.
                </p>
              </div>

              {/* Social Links */}
              <div className="space-y-3">
                <h4 className="text-white font-medium">Connect With Me</h4>
                <div className="flex space-x-4">
                  {socialLinks.map(({ icon: Icon, href, label, color }) => (
                    <motion.a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      whileHover={{ scale: 1.2, y: -2 }}
                      whileTap={{ scale: 0.9 }}
                      className={`p-2 bg-gray-800 rounded-lg text-gray-400 ${color} transition-all duration-200 hover:bg-gray-700`}
                    >
                      <Icon className="h-5 w-5" />
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h4 className="text-white font-medium">Quick Links</h4>
              <nav className="space-y-3">
                {quickLinks.map((link) => (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    whileHover={{ x: 4 }}
                    className="block text-gray-400 hover:text-yellow-500 transition-colors duration-200"
                  >
                    {link.label}
                  </motion.a>
                ))}
              </nav>
            </motion.div>

            {/* Services */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h4 className="text-white font-medium">Services</h4>
              <div className="space-y-3">
                {services.map((service) => (
                  <div
                    key={service}
                    className="flex items-center text-gray-400"
                  >
                    <div className="w-2 h-2 bg-yellow-500 rounded-full mr-3" />
                    {service}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h4 className="text-white font-medium">Get In Touch</h4>
              <div className="space-y-4">
                {contactInfo.map(({ icon: Icon, label, href }) => (
                  <div key={label} className="flex items-center space-x-3">
                    <div className="p-2 bg-gray-800 rounded-lg">
                      <Icon className="h-4 w-4 text-yellow-500" />
                    </div>
                    {href ? (
                      <a
                        href={href}
                        className="text-gray-400 hover:text-yellow-500 transition-colors duration-200 text-sm"
                      >
                        {label}
                      </a>
                    ) : (
                      <span className="text-gray-400 text-sm">{label}</span>
                    )}
                  </div>
                ))}
              </div>

              {/* CTA Button */}
              <div className="pt-4">
                <Button
                  onClick={() => document.getElementById('cv')?.scrollIntoView({ behavior: 'smooth' })}
                  className="w-full bg-gradient-to-r from-yellow-500 to-yellow-600 text-black hover:from-yellow-400 hover:to-yellow-500 font-medium"
                >
                  <Download className="h-4 w-4 mr-2" />
                  Download Resume
                </Button>
              </div>
            </motion.div>
          </div>
        </div>

        <Separator className="bg-gray-800" />

        {/* Bottom Footer */}
        <div className="py-8">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="flex items-center text-gray-400 text-sm"
            >
              <span>© {currentYear} Ruben Elisée UM NLEND. Made with </span>
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="mx-1"
              >
                <Heart className="h-4 w-4 text-red-500 fill-current" />
              </motion.div>
              <span> in Cameroon</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="flex items-center space-x-6"
            >
              <div className="flex items-center space-x-4 text-sm text-gray-400">
                <a href="#" className="hover:text-yellow-500 transition-colors duration-200">
                  Privacy Policy
                </a>
                <a href="#" className="hover:text-yellow-500 transition-colors duration-200">
                  Terms of Service
                </a>
              </div>

              {/* Back to Top Button */}
              <Button
                onClick={scrollToTop}
                size="sm"
                variant="outline"
                className="border-gray-600 text-gray-400 hover:border-yellow-500 hover:text-yellow-500 hover:bg-yellow-500/10"
              >
                <ArrowUp className="h-4 w-4 mr-1" />
                Top
              </Button>
            </motion.div>
          </div>
        </div>

        {/* Background decoration */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-yellow-500 to-transparent opacity-30" />
      </div>
    </footer>
  );
}