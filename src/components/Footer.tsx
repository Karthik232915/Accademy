import { Facebook, Twitter, Instagram, Linkedin, Youtube, Mail, Phone, MapPin, ArrowRight, BookOpen, Users, Award, Globe } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const services = [
    { name: "Tuition Classes", href: "#services" },
    { name: "Internship Programs", href: "#internships" },
    { name: "Academic Projects", href: "#projects" },
    { name: "Study Abroad", href: "#study-abroad" },
    { name: "Career Guidance", href: "#services" },
    { name: "Job Placement", href: "#jobs" }
  ];

  const quickLinks = [
    { name: "About Us", href: "#about" },
    { name: "Our Team", href: "#about" },
    { name: "Success Stories", href: "#testimonials" },
    { name: "Contact", href: "#contact" },
    { name: "Blog", href: "#" },
    { name: "FAQs", href: "#" }
  ];

  const resources = [
    { name: "Application Guide", href: "#" },
    { name: "Scholarship Database", href: "#" },
    { name: "Career Resources", href: "#" },
    { name: "University Rankings", href: "#" },
    { name: "Admission Calendar", href: "#" },
    { name: "Student Portal", href: "#" }
  ];

  const socialLinks = [
    { icon: Facebook, href: "#", name: "Facebook", color: "blue" },
    { icon: Twitter, href: "#", name: "Twitter", color: "sky" },
    { icon: Instagram, href: "#", name: "Instagram", color: "pink" },
    { icon: Linkedin, href: "#", name: "LinkedIn", color: "indigo" },
    { icon: Youtube, href: "#", name: "YouTube", color: "red" }
  ];

  const achievements = [
    { icon: Users, value: "5000+", label: "Students Guided" },
    { icon: BookOpen, value: "50+", label: "Partner Universities" },
    { icon: Award, value: "95%", label: "Success Rate" },
    { icon: Globe, value: "25+", label: "Countries" }
  ];

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 pt-16 pb-8">
        {/* Top Section */}
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8 mb-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">EA</span>
              </div>
              <div>
                <h3 className="text-xl font-bold">Education Academy</h3>
                <p className="text-gray-400 text-sm">Excellence in Education</p>
              </div>
            </div>
            
            <p className="text-gray-300 leading-relaxed mb-6">
              Empowering students and professionals with quality education, career guidance, 
              and international opportunities for over 15 years.
            </p>

            {/* Contact Info */}
            <div className="space-y-3 mb-6">
              <div className="flex items-center text-gray-300">
                <MapPin className="w-4 h-4 mr-3 flex-shrink-0" />
                <span className="text-sm">123 Education Street, Learning City, LC 12345</span>
              </div>
              <div className="flex items-center text-gray-300">
                <Phone className="w-4 h-4 mr-3 flex-shrink-0" />
                <span className="text-sm">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center text-gray-300">
                <Mail className="w-4 h-4 mr-3 flex-shrink-0" />
                <span className="text-sm">info@educationacademy.com</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex space-x-3">
              {socialLinks.map((social, index) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    className={`w-10 h-10 bg-gray-800 hover:bg-${social.color}-600 rounded-lg flex items-center justify-center transition-colors duration-200`}
                    aria-label={social.name}
                  >
                    <IconComponent className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Our Services</h4>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <a
                    href={service.href}
                    className="text-gray-300 hover:text-white transition-colors duration-200 text-sm flex items-center group"
                  >
                    <ArrowRight className="w-3 h-3 mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-colors duration-200 text-sm flex items-center group"
                  >
                    <ArrowRight className="w-3 h-3 mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Resources</h4>
            <ul className="space-y-3 mb-6">
              {resources.map((resource, index) => (
                <li key={index}>
                  <a
                    href={resource.href}
                    className="text-gray-300 hover:text-white transition-colors duration-200 text-sm flex items-center group"
                  >
                    <ArrowRight className="w-3 h-3 mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                    {resource.name}
                  </a>
                </li>
              ))}
            </ul>

            {/* Newsletter */}
            <div className="bg-gray-800 rounded-lg p-4">
              <h5 className="font-semibold mb-3">Stay Updated</h5>
              <p className="text-gray-400 text-xs mb-3">Get latest updates on programs and opportunities</p>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 bg-gray-700 text-white px-3 py-2 rounded-l-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button className="bg-blue-600 hover:bg-blue-700 px-3 py-2 rounded-r-lg transition-colors duration-200">
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Achievements Section */}
        <div className="border-y border-gray-800 py-8 mb-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {achievements.map((achievement, index) => {
              const IconComponent = achievement.icon;
              return (
                <div key={index} className="group">
                  <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mx-auto mb-3 group-hover:bg-blue-500 transition-colors duration-200">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <div className="text-2xl font-bold text-white mb-1">{achievement.value}</div>
                  <div className="text-gray-400 text-sm">{achievement.label}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="text-gray-400 text-sm">
            <p>&copy; {currentYear} Education Academy. All rights reserved.</p>
          </div>
          
          <div className="flex flex-wrap justify-center md:justify-end space-x-6 text-sm">
            <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">Privacy Policy</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">Terms of Service</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">Cookie Policy</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">Sitemap</a>
          </div>
        </div>

        {/* Back to Top */}
        <div className="text-center mt-8">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-all duration-200 inline-flex items-center"
          >
            Back to Top
            <ArrowRight className="ml-2 w-4 h-4 transform -rotate-90" />
          </button>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="bg-gray-950 py-4">
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row justify-between items-center text-center">
            <p className="text-gray-500 text-xs">
              Designed and developed with by Education Academy 
            </p>
            <div className="flex items-center space-x-4 mt-2 sm:mt-0">
              <span className="text-gray-500 text-xs">Powered by ZenSol Software Solutions</span>
              </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;