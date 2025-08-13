import React, { useState } from 'react';
import { BookOpen, Briefcase, Code, Globe, Users, TrendingUp, ArrowRight, Check } from 'lucide-react';

const Services = () => {
  const [activeService, setActiveService] = useState(0);

  const services = [
    {
      icon: BookOpen,
      title: "Tuition Classes",
      subtitle: "School & College Students",
      description: "Comprehensive academic support for students from grade 1 to college level with personalized attention and proven methodologies.",
      features: [
        "One-on-one and group sessions",
        "Subject-specific expert tutors",
        "Regular progress assessments",
        "Exam preparation & mock tests",
        "Flexible scheduling options"
      ],
      image: "https://images.pexels.com/photos/5212317/pexels-photo-5212317.jpeg?auto=compress&cs=tinysrgb&w=600",
      color: "blue"
    },
    {
      icon: Briefcase,
      title: "Internship Programs",
      subtitle: "College Students",
      description: "Connect with top companies and gain real-world experience through our extensive internship network.",
      features: [
        "3-6 months internship programs",
        "Industry mentorship",
        "Certificate of completion",
        "Potential job conversion",
        "Skill development workshops"
      ],
      image: "https://images.pexels.com/photos/3182773/pexels-photo-3182773.jpeg?auto=compress&cs=tinysrgb&w=600",
      color: "green"
    },
    {
      icon: Code,
      title: "Academic Projects",
      subtitle: "Project Guidance & Development",
      description: "Expert guidance for final year projects, research work, and technical implementations across various domains.",
      features: [
        "Project topic selection",
        "Technical implementation support",
        "Research methodology guidance",
        "Documentation assistance",
        "Presentation preparation"
      ],
      image: "https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg?auto=compress&cs=tinysrgb&w=600",
      color: "purple"
    },
    {
      icon: Globe,
      title: "Study Abroad",
      subtitle: "International Education",
      description: "Complete assistance for studying abroad including university selection, applications, and visa processing.",
      features: [
        "University selection guidance",
        "Application processing",
        "Visa assistance",
        "Scholarship opportunities",
        "Pre-departure orientation"
      ],
      image: "https://images.pexels.com/photos/267885/pexels-photo-267885.jpeg?auto=compress&cs=tinysrgb&w=600",
      color: "indigo"
    },
    {
      icon: TrendingUp,
      title: "Career Guidance",
      subtitle: "Professional Development",
      description: "Comprehensive career counseling and skill development programs for degree holders entering the job market.",
      features: [
        "Career assessment & planning",
        "Resume building workshops",
        "Interview preparation",
        "Skill gap analysis",
        "Industry insights"
      ],
      image: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=600",
      color: "yellow"
    },
    {
      icon: Users,
      title: "Job Placement",
      subtitle: "Employment Opportunities",
      description: "Direct job placement services with our partner companies across various industries and experience levels.",
      features: [
        "Job matching services",
        "Partner company network",
        "Salary negotiation support",
        "Onboarding assistance",
        "Career progression tracking"
      ],
      image: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=600",
      color: "red"
    }
  ];

  const colorClasses = {
    blue: "from-blue-500 to-blue-600",
    green: "from-green-500 to-green-600",
    purple: "from-purple-500 to-purple-600",
    indigo: "from-indigo-500 to-indigo-600",
    yellow: "from-yellow-500 to-yellow-600",
    red: "from-red-500 to-red-600"
  };

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive educational services designed to support your entire academic 
            and professional journey from school to career success.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div
                key={index}
                className={`bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden cursor-pointer transform hover:-translate-y-2 ${
                  activeService === index ? 'ring-2 ring-blue-500' : ''
                }`}
                onClick={() => setActiveService(index)}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${colorClasses[service.color]} opacity-80`}></div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <IconComponent className="w-8 h-8 mb-2" />
                    <h3 className="text-xl font-bold">{service.title}</h3>
                    <p className="text-sm opacity-90">{service.subtitle}</p>
                  </div>
                </div>
                
                <div className="p-6">
                  <p className="text-gray-600 mb-4 leading-relaxed">{service.description}</p>
                  
                  <div className="space-y-2 mb-6">
                    {service.features.slice(0, 3).map((feature, idx) => (
                      <div key={idx} className="flex items-center text-sm text-gray-700">
                        <Check className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                        {feature}
                      </div>
                    ))}
                  </div>
                  
                  <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg font-medium transition-colors duration-200 flex items-center justify-center">
                    Learn More
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Detailed Service View */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <div className="flex items-center mb-4">
                {React.createElement(services[activeService].icon, { 
                  className: "w-12 h-12 text-blue-600 mr-4" 
                })}
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">{services[activeService].title}</h3>
                  <p className="text-blue-600 font-medium">{services[activeService].subtitle}</p>
                </div>
              </div>
              
              <p className="text-gray-700 mb-6 text-lg leading-relaxed">
                {services[activeService].description}
              </p>
              
              <h4 className="text-lg font-semibold text-gray-900 mb-4">Key Features:</h4>
              <div className="space-y-3 mb-8">
                {services[activeService].features.map((feature, idx) => (
                  <div key={idx} className="flex items-center">
                    <Check className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-medium transition-colors duration-200">
                  Get Started
                </button>
                <button className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-3 rounded-lg font-medium transition-colors duration-200">
                  Contact Us
                </button>
              </div>
            </div>
            
            <div className="relative">
              <img
                src={services[activeService].image}
                alt={services[activeService].title}
                className="w-full h-80 object-cover rounded-xl shadow-lg"
              />
              <div className={`absolute inset-0 bg-gradient-to-t ${colorClasses[services[activeService].color]} opacity-20 rounded-xl`}></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;