import { motion } from 'framer-motion';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Star, Quote, User, Building2, Calendar } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const testimonials = [
  {
    id: 1,
    name: 'Sarah Johnson',
    role: 'Product Manager',
    company: 'TechCorp Solutions',
    rating: 5,
    date: 'November 2024',
    content: "Ruben's expertise in mobile web branding is exceptional. He transformed our outdated interface into a modern, user-friendly experience that increased our conversion rates by 40%. His attention to detail and understanding of user psychology is remarkable.",
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612c8c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbnxlbnwxfHx8fDE3NTkzNTI1OTh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    project: 'E-commerce Platform Redesign',
    type: 'UI/UX Design'
  },
  {
    id: 2,
    name: 'Marcus Chen',
    role: 'CTO',
    company: 'StartupXYZ',
    rating: 5,
    date: 'October 2024',
    content: "Working with Ruben was a game-changer for our startup. His frontend development skills are top-notch, and he delivered a responsive, fast-loading web application that perfectly matched our design vision. Communication was excellent throughout the project.",
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYW58ZW58MXx8fHwxNzU5MzUyNTk4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    project: 'Progressive Web App Development',
    type: 'Frontend Development'
  },
  {
    id: 3,
    name: 'Elena Rodriguez',
    role: 'Marketing Director',
    company: 'BrandCraft Agency',
    rating: 5,
    date: 'September 2024',
    content: "Ruben created a stunning brand identity for our client that perfectly captured their vision. His understanding of brand psychology and modern design trends resulted in a cohesive visual system that resonated with the target audience immediately.",
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbnxlbnwxfHx8fDE3NTkzNTI1OTh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    project: 'Complete Brand Identity System',
    type: 'Branding'
  },
  {
    id: 4,
    name: 'David Thompson',
    role: 'Founder',
    company: 'HealthTech Innovations',
    rating: 5,
    date: 'August 2024',
    content: "Ruben's mobile-first approach was exactly what we needed for our healthcare app. He created an intuitive, accessible design that our users love. His expertise in healthcare UX/UI made all the difference in creating a trustworthy, professional interface.",
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYW58ZW58MXx8fHwxNzU5MzUyNTk4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    project: 'Healthcare Mobile App UI',
    type: 'Mobile Design'
  },
  {
    id: 5,
    name: 'Amanda Foster',
    role: 'Creative Director',
    company: 'Digital Dreams Studio',
    rating: 5,
    date: 'July 2024',
    content: "Ruben is a true professional who delivers exceptional results. His ability to translate complex requirements into elegant, functional designs is impressive. The final product exceeded our expectations and received overwhelmingly positive feedback from users.",
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbnxlbnwxfHx8fDE3NTkzNTI1OTh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    project: 'SaaS Dashboard Redesign',
    type: 'UI/UX Design'
  },
  {
    id: 6,
    name: 'James Wilson',
    role: 'Lead Developer',
    company: 'Fintech Solutions Ltd',
    rating: 4,
    date: 'June 2024',
    content: "Collaborating with Ruben on our fintech platform was seamless. His code is clean, well-documented, and follows best practices. He's also great at explaining technical concepts to non-technical stakeholders, which made the project run smoothly.",
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYW58ZW58MXx8fHwxNzU5MzUyNTk4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    project: 'Cryptocurrency Trading Platform',
    type: 'Frontend Development'
  }
];

export function Testimonials() {
  const renderStars = (rating: number) => {
    return [...Array(5)].map((_, index) => (
      <Star
        key={index}
        className={`h-4 w-4 ${
          index < rating 
            ? 'text-yellow-500 fill-current' 
            : 'text-gray-600'
        }`}
      />
    ));
  };

  const averageRating = testimonials.reduce((sum, testimonial) => sum + testimonial.rating, 0) / testimonials.length;

  return (
    <section id="testimonials" className="py-20 bg-gradient-to-br from-black via-gray-900 to-blue-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center mb-4">
            <Quote className="h-8 w-8 text-yellow-500 mr-2" />
            <Badge className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-black">
              Client Testimonials
            </Badge>
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            What Clients <span className="text-yellow-500">Say</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            Don't just take my word for it. Here's what industry professionals and satisfied clients have to say about working with me.
          </p>

          {/* Rating Summary */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex items-center justify-center space-x-4 mb-8"
          >
            <div className="flex items-center space-x-1">
              {renderStars(Math.round(averageRating))}
            </div>
            <span className="text-2xl font-black text-yellow-500">
              {averageRating.toFixed(1)}
            </span>
            <span className="text-gray-400">
              / 5.0 ({testimonials.length} reviews)
            </span>
          </motion.div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="group"
            >
              <Card className="bg-gray-900/50 border-gray-700 hover:border-yellow-500/50 transition-all duration-300 h-full backdrop-blur-sm">
                <CardContent className="p-6 space-y-4">
                  {/* Header with avatar and info */}
                  <div className="flex items-start space-x-4">
                    <div className="relative">
                      <div className="w-12 h-12 rounded-full overflow-hidden ring-2 ring-yellow-500/20 group-hover:ring-yellow-500/50 transition-all duration-300">
                        <ImageWithFallback
                          src={testimonial.avatar}
                          alt={testimonial.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center">
                        <User className="h-3 w-3 text-black" />
                      </div>
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <h3 className="text-white font-medium group-hover:text-yellow-500 transition-colors duration-200">
                        {testimonial.name}
                      </h3>
                      <p className="text-gray-400 text-sm">{testimonial.role}</p>
                      <div className="flex items-center text-gray-500 text-xs mt-1">
                        <Building2 className="h-3 w-3 mr-1" />
                        {testimonial.company}
                      </div>
                    </div>
                  </div>

                  {/* Rating and date */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-1">
                      {renderStars(testimonial.rating)}
                    </div>
                    <div className="flex items-center text-gray-400 text-xs">
                      <Calendar className="h-3 w-3 mr-1" />
                      {testimonial.date}
                    </div>
                  </div>

                  {/* Testimonial content */}
                  <div className="relative">
                    <Quote className="h-8 w-8 text-yellow-500/20 absolute -top-2 -left-2" />
                    <p className="text-gray-300 leading-relaxed text-sm pl-6">
                      "{testimonial.content}"
                    </p>
                  </div>

                  {/* Project info */}
                  <div className="pt-4 border-t border-gray-700">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-400">Project:</span>
                      <Badge
                        variant="outline"
                        className="text-xs border-gray-600 text-gray-300"
                      >
                        {testimonial.type}
                      </Badge>
                    </div>
                    <p className="text-yellow-500 text-sm font-medium mt-1">
                      {testimonial.project}
                    </p>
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
            { label: 'Happy Clients', value: '15', suffix: '+' },
            { label: 'Projects Completed', value: '25', suffix: '+' },
            { label: 'Average Rating', value: averageRating.toFixed(1), suffix: '/5' },
            { label: 'Return Clients', value: '80', suffix: '%' },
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

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <Card className="bg-gradient-to-r from-yellow-500/10 to-blue-600/10 border-yellow-500/30 max-w-2xl mx-auto">
            <CardContent className="p-8">
              <h3 className="text-2xl font-black text-white mb-4">
                Ready to Join These <span className="text-yellow-500">Success Stories?</span>
              </h3>
              <p className="text-gray-300 mb-6">
                Let's discuss how I can help bring your vision to life with exceptional design and development.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.a
                  href="mailto:reliseeumnmlend@gmail.com"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-yellow-500 to-yellow-600 text-black font-medium rounded-lg hover:from-yellow-400 hover:to-yellow-500 transition-all duration-200"
                >
                  Start Your Project
                </motion.a>
                <motion.button
                  onClick={() => document.getElementById('cv')?.scrollIntoView({ behavior: 'smooth' })}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center justify-center px-6 py-3 border border-blue-500 text-blue-400 font-medium rounded-lg hover:bg-blue-500 hover:text-white transition-all duration-200"
                >
                  View My Resume
                </motion.button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}