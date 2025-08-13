import React, { useState } from 'react';
import { Clock, MapPin, DollarSign, Users, ArrowRight, Star } from 'lucide-react';

const Internships = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  
  const categories = ['All', 'Technology', 'Marketing', 'Finance', 'Design', 'Operations'];
  
  const internships = [
    {
      id: 1,
      title: "Software Development Intern",
      company: "TechCorp Solutions",
      location: "San Francisco, CA",
      duration: "3-6 months",
      stipend: "$1,500/month",
      category: "Technology",
      requirements: ["Computer Science/IT background", "Basic programming knowledge", "Problem-solving skills"],
      description: "Work on real-world projects with our development team, learn modern technologies, and contribute to innovative solutions.",
      rating: 4.8,
      applicants: 45,
      logo: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=100"
    },
    {
      id: 2,
      title: "Digital Marketing Intern",
      company: "Creative Minds Agency",
      location: "New York, NY",
      duration: "4 months",
      stipend: "$1,200/month",
      category: "Marketing",
      requirements: ["Marketing/Business background", "Social media knowledge", "Creative thinking"],
      description: "Support marketing campaigns, content creation, and social media management for diverse clients.",
      rating: 4.6,
      applicants: 62,
      logo: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=100"
    },
    {
      id: 3,
      title: "Financial Analyst Intern",
      company: "Investment Partners LLC",
      location: "Chicago, IL",
      duration: "6 months",
      stipend: "$1,800/month",
      category: "Finance",
      requirements: ["Finance/Economics background", "Excel proficiency", "Analytical skills"],
      description: "Assist with financial modeling, market research, and investment analysis under senior analyst guidance.",
      rating: 4.9,
      applicants: 33,
      logo: "https://images.pexels.com/photos/3183153/pexels-photo-3183153.jpeg?auto=compress&cs=tinysrgb&w=100"
    },
    {
      id: 4,
      title: "UX/UI Design Intern",
      company: "Design Studio Pro",
      location: "Austin, TX",
      duration: "4-5 months",
      stipend: "$1,400/month",
      category: "Design",
      requirements: ["Design background", "Figma/Adobe skills", "Portfolio required"],
      description: "Create user interfaces, conduct user research, and contribute to design systems for various client projects.",
      rating: 4.7,
      applicants: 28,
      logo: "https://images.pexels.com/photos/3182773/pexels-photo-3182773.jpeg?auto=compress&cs=tinysrgb&w=100"
    },
    {
      id: 5,
      title: "Operations Management Intern",
      company: "Global Logistics Inc",
      location: "Miami, FL",
      duration: "5 months",
      stipend: "$1,300/month",
      category: "Operations",
      requirements: ["Business/Operations background", "Process improvement mindset", "Communication skills"],
      description: "Optimize operational processes, analyze supply chain efficiency, and support project management initiatives.",
      rating: 4.5,
      applicants: 41,
      logo: "https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=100"
    },
    {
      id: 6,
      title: "Data Science Intern",
      company: "Analytics Hub",
      location: "Seattle, WA",
      duration: "6 months",
      stipend: "$1,600/month",
      category: "Technology",
      requirements: ["Statistics/CS background", "Python/R knowledge", "Data visualization skills"],
      description: "Work with big data, create predictive models, and develop insights for business decision-making.",
      rating: 4.8,
      applicants: 37,
      logo: "https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=100"
    }
  ];

  const filteredInternships = selectedCategory === 'All' 
    ? internships 
    : internships.filter(internship => internship.category === selectedCategory);

  const [applicationForm, setApplicationForm] = useState({
    name: '',
    email: '',
    phone: '',
    university: '',
    major: '',
    gpa: '',
    internshipId: '',
    coverLetter: ''
  });

  const [showApplicationForm, setShowApplicationForm] = useState(false);

  const handleApplicationSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Handle form submission
    alert('Application submitted successfully! We will contact you soon.');
    setShowApplicationForm(false);
    setApplicationForm({
      name: '', email: '', phone: '', university: '', major: '', gpa: '', internshipId: '', coverLetter: ''
    });
  };

  return (
    <section id="internships" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Internship Programs</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Launch your career with hands-on experience through our internship programs 
            with leading companies across various industries.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-200 ${
                selectedCategory === category
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Internships Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {filteredInternships.map((internship) => (
            <div key={internship.id} className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100">
              {/* Card Header */}
              <div className="p-6 border-b border-gray-100">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <img
                      src={internship.logo}
                      alt={internship.company}
                      className="w-12 h-12 rounded-lg object-cover"
                    />
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">{internship.title}</h3>
                      <p className="text-blue-600 font-medium">{internship.company}</p>
                    </div>
                  </div>
                  <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                    {internship.category}
                  </span>
                </div>

                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  {internship.description}
                </p>

                {/* Internship Details */}
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-gray-600 text-sm">
                    <MapPin className="w-4 h-4 mr-2" />
                    {internship.location}
                  </div>
                  <div className="flex items-center text-gray-600 text-sm">
                    <Clock className="w-4 h-4 mr-2" />
                    {internship.duration}
                  </div>
                  <div className="flex items-center text-gray-600 text-sm">
                    <DollarSign className="w-4 h-4 mr-2" />
                    {internship.stipend}
                  </div>
                </div>

                {/* Rating and Applicants */}
                <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                  <div className="flex items-center">
                    <Star className="w-4 h-4 text-yellow-400 mr-1" />
                    <span>{internship.rating}</span>
                  </div>
                  <div className="flex items-center">
                    <Users className="w-4 h-4 mr-1" />
                    <span>{internship.applicants} applicants</span>
                  </div>
                </div>

                {/* Requirements */}
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2 text-sm">Requirements:</h4>
                  <ul className="space-y-1">
                    {internship.requirements.map((req, index) => (
                      <li key={index} className="text-xs text-gray-600 flex items-center">
                        <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-2 flex-shrink-0"></div>
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Card Footer */}
              <div className="p-6">
                <button
                  onClick={() => {
                    setApplicationForm({ ...applicationForm, internshipId: internship.id.toString() });
                    setShowApplicationForm(true);
                  }}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg font-medium transition-colors duration-200 flex items-center justify-center"
                >
                  Apply Now
                  <ArrowRight className="ml-2 w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Application Process */}
        <div className="bg-blue-50 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Application Process</h3>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-xl">1</span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Submit Application</h4>
              <p className="text-gray-600 text-sm">Complete the application form with your details and upload required documents.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-xl">2</span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Initial Screening</h4>
              <p className="text-gray-600 text-sm">Our team reviews applications and conducts initial screening within 3-5 business days.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-xl">3</span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Interview Process</h4>
              <p className="text-gray-600 text-sm">Shortlisted candidates participate in interviews with our partner companies.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-xl">4</span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Start Internship</h4>
              <p className="text-gray-600 text-sm">Selected candidates begin their internship journey with ongoing support from our team.</p>
            </div>
          </div>
        </div>

        {/* Application Form Modal */}
        {showApplicationForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-gray-900">Apply for Internship</h3>
                <button
                  onClick={() => setShowApplicationForm(false)}
                  className="text-gray-500 hover:text-gray-700 text-2xl"
                >
                  ×
                </button>
              </div>

              <form onSubmit={handleApplicationSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      value={applicationForm.name}
                      onChange={(e) => setApplicationForm({ ...applicationForm, name: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                    <input
                      type="email"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      value={applicationForm.email}
                      onChange={(e) => setApplicationForm({ ...applicationForm, email: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      value={applicationForm.phone}
                      onChange={(e) => setApplicationForm({ ...applicationForm, phone: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">University *</label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      value={applicationForm.university}
                      onChange={(e) => setApplicationForm({ ...applicationForm, university: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Major/Field of Study *</label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      value={applicationForm.major}
                      onChange={(e) => setApplicationForm({ ...applicationForm, major: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">GPA</label>
                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      max="4"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      value={applicationForm.gpa}
                      onChange={(e) => setApplicationForm({ ...applicationForm, gpa: e.target.value })}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Cover Letter</label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Tell us why you're interested in this internship..."
                    value={applicationForm.coverLetter}
                    onChange={(e) => setApplicationForm({ ...applicationForm, coverLetter: e.target.value })}
                  ></textarea>
                </div>

                <div className="flex gap-4">
                  <button
                    type="submit"
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-lg font-medium transition-colors duration-200"
                  >
                    Submit Application
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowApplicationForm(false)}
                    className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors duration-200"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Internships;