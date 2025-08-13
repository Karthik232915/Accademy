import React, { useState } from 'react';
import { Code, Database, Smartphone, Globe, Brain, Shield, ArrowRight, CheckCircle, Clock, Users } from 'lucide-react';

const Projects = () => {
  const [activeTab, setActiveTab] = useState('guidance');

  const projectCategories = [
    { icon: Code, name: "Web Development", count: 45, color: "blue" },
    { icon: Smartphone, name: "Mobile Apps", count: 32, color: "green" },
    { icon: Database, name: "Data Science", count: 28, color: "purple" },
    { icon: Brain, name: "AI/ML", count: 23, color: "red" },
    { icon: Shield, name: "Cybersecurity", count: 18, color: "yellow" },
    { icon: Globe, name: "IoT", count: 15, color: "indigo" }
  ];

  const featuredProjects = [
    {
      title: "E-commerce Platform with AI Recommendations",
      category: "Web Development",
      description: "Full-stack web application with machine learning-based product recommendations and payment integration.",
      technologies: ["React", "Node.js", "Python", "TensorFlow", "MongoDB"],
      duration: "3-4 months",
      difficulty: "Advanced",
      students: 8,
      image: "https://images.pexels.com/photos/4974914/pexels-photo-4974914.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
      title: "Smart Campus Management System",
      category: "Mobile Apps",
      description: "Mobile app for university management including attendance, grades, notifications, and campus navigation.",
      technologies: ["React Native", "Firebase", "Google Maps API", "Push Notifications"],
      duration: "2-3 months",
      difficulty: "Intermediate",
      students: 12,
      image: "https://images.pexels.com/photos/4974920/pexels-photo-4974920.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
      title: "Real-time Stock Market Predictor",
      category: "Data Science",
      description: "Machine learning model to predict stock prices using historical data and real-time market indicators.",
      technologies: ["Python", "Pandas", "Scikit-learn", "LSTM", "Flask", "Chart.js"],
      duration: "2-3 months",
      difficulty: "Advanced",
      students: 6,
      image: "https://images.pexels.com/photos/4974915/pexels-photo-4974915.jpeg?auto=compress&cs=tinysrgb&w=600"
    }
  ];

  const services = [
    {
      title: "Topic Selection & Research",
      description: "Expert guidance in choosing relevant, innovative project topics based on current industry trends and your interests.",
      features: ["Industry trend analysis", "Feasibility assessment", "Literature review support", "Novelty verification"]
    },
    {
      title: "Technical Implementation",
      description: "Hands-on support for coding, system design, architecture planning, and technology selection.",
      features: ["Code review sessions", "Architecture guidance", "Technology recommendations", "Best practices training"]
    },
    {
      title: "Documentation & Presentation",
      description: "Complete assistance with project documentation, report writing, and presentation preparation.",
      features: ["Technical documentation", "Report formatting", "Presentation design", "Defense preparation"]
    },
    {
      title: "Deployment & Testing",
      description: "Support for project deployment, testing strategies, and performance optimization.",
      features: ["Cloud deployment", "Testing frameworks", "Performance optimization", "Security implementation"]
    }
  ];

  const process = [
    {
      step: 1,
      title: "Initial Consultation",
      description: "Discuss your interests, requirements, and project scope with our experts."
    },
    {
      step: 2,
      title: "Project Planning",
      description: "Create detailed project timeline, milestones, and resource allocation plan."
    },
    {
      step: 3,
      title: "Development Support",
      description: "Regular mentoring sessions, code reviews, and technical guidance throughout development."
    },
    {
      step: 4,
      title: "Final Review",
      description: "Complete project review, documentation finalization, and presentation preparation."
    }
  ];

  return (
    <section id="projects" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Academic Project Guidance</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Expert guidance for your final year projects, research work, and technical implementations 
            across various domains with industry-relevant technologies.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-12">
          <div className="bg-white rounded-lg p-1 shadow-md">
            <button
              onClick={() => setActiveTab('guidance')}
              className={`px-6 py-3 rounded-md font-medium transition-colors duration-200 ${
                activeTab === 'guidance'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              Project Guidance
            </button>
            <button
              onClick={() => setActiveTab('categories')}
              className={`px-6 py-3 rounded-md font-medium transition-colors duration-200 ${
                activeTab === 'categories'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              Project Categories
            </button>
            <button
              onClick={() => setActiveTab('featured')}
              className={`px-6 py-3 rounded-md font-medium transition-colors duration-200 ${
                activeTab === 'featured'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              Featured Projects
            </button>
          </div>
        </div>

        {/* Project Guidance Tab */}
        {activeTab === 'guidance' && (
          <div className="space-y-16">
            {/* Services Grid */}
            <div className="grid md:grid-cols-2 gap-8">
              {services.map((service, index) => (
                <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                  
                  <div className="space-y-3">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center">
                        <CheckCircle className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Process Section */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">Our Process</h3>
              <div className="grid md:grid-cols-4 gap-8">
                {process.map((item, index) => (
                  <div key={index} className="text-center relative">
                    <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-white font-bold text-xl">{item.step}</span>
                    </div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h4>
                    <p className="text-gray-600 text-sm">{item.description}</p>
                    
                    {index < process.length - 1 && (
                      <ArrowRight className="hidden md:block absolute top-8 -right-4 w-6 h-6 text-blue-300" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Project Categories Tab */}
        {activeTab === 'categories' && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projectCategories.map((category, index) => {
              const IconComponent = category.icon;
              return (
                <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                  <div className="flex items-center mb-6">
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center mr-4 bg-${category.color}-100`}>
                      <IconComponent className={`w-6 h-6 text-${category.color}-600`} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">{category.name}</h3>
                      <p className="text-gray-600 text-sm">{category.count} projects completed</p>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Difficulty Range</span>
                      <span className="font-medium text-gray-900">Beginner - Advanced</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Duration</span>
                      <span className="font-medium text-gray-900">2-6 months</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Team Size</span>
                      <span className="font-medium text-gray-900">1-4 members</span>
                    </div>
                  </div>
                  
                  <button className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg font-medium transition-colors duration-200">
                    View Projects
                  </button>
                </div>
              );
            })}
          </div>
        )}

        {/* Featured Projects Tab */}
        {activeTab === 'featured' && (
          <div className="space-y-8">
            {featuredProjects.map((project, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="grid lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-1">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-64 lg:h-full object-cover"
                    />
                  </div>
                  
                  <div className="lg:col-span-2 p-8">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                          {project.category}
                        </span>
                        <h3 className="text-2xl font-bold text-gray-900 mt-3 mb-2">{project.title}</h3>
                        <p className="text-gray-600 leading-relaxed">{project.description}</p>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.technologies.map((tech, idx) => (
                        <span key={idx} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                          {tech}
                        </span>
                      ))}
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4 mb-6">
                      <div className="flex items-center text-sm">
                        <Clock className="w-4 h-4 text-gray-500 mr-2" />
                        <span className="text-gray-600">{project.duration}</span>
                      </div>
                      <div className="flex items-center text-sm">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                        <span className="text-gray-600">{project.difficulty}</span>
                      </div>
                      <div className="flex items-center text-sm">
                        <Users className="w-4 h-4 text-blue-500 mr-2" />
                        <span className="text-gray-600">{project.students} students</span>
                      </div>
                    </div>
                    
                    <div className="flex gap-4">
                      <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200 flex items-center">
                        Get Guidance
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </button>
                      <button className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200">
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            
            {/* CTA Section */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-8 text-center text-white">
              <h3 className="text-2xl font-bold mb-4">Ready to Start Your Project?</h3>
              <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
                Get personalized guidance from our experts and bring your innovative ideas to life 
                with industry-standard implementation and comprehensive support.
              </p>
              <button className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-3 rounded-lg font-medium transition-colors duration-200">
                Schedule Consultation
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;