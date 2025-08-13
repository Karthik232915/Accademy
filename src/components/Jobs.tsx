import { useState } from 'react';
import { Briefcase, MapPin, DollarSign, Clock, Users, Filter, Search, ArrowRight, Building, Bookmark } from 'lucide-react';

const Jobs = () => {
  const [filters, setFilters] = useState({
    category: 'All',
    location: 'All',
    experience: 'All',
    salary: 'All'
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [savedJobs, setSavedJobs] = useState<number[]>([]);

  const categories = ['All', 'Technology', 'Finance', 'Marketing', 'Healthcare', 'Education', 'Engineering'];
  const locations = ['All', 'Remote', 'New York', 'San Francisco', 'Chicago', 'Austin', 'Boston'];
  const experienceLevels = ['All', 'Entry Level', '1-3 years', '3-5 years', '5+ years'];
  const salaryRanges = ['All', '$40k-60k', '$60k-80k', '$80k-100k', '$100k+'];

  const jobs = [
    {
      id: 1,
      title: "Software Engineer",
      company: "TechCorp Inc.",
      location: "San Francisco, CA",
      type: "Full-time",
      salary: "$85,000 - $120,000",
      experience: "1-3 years",
      category: "Technology",
      postedDate: "2 days ago",
      description: "Join our dynamic team to build scalable web applications using modern technologies.",
      requirements: ["Bachelor's in Computer Science", "React.js experience", "Node.js knowledge", "Problem-solving skills"],
      benefits: ["Health insurance", "401k matching", "Flexible hours", "Remote work options"],
      logo: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=100",
      urgent: true
    },
    {
      id: 2,
      title: "Financial Analyst",
      company: "Global Finance Solutions",
      location: "New York, NY",
      type: "Full-time",
      salary: "$65,000 - $85,000",
      experience: "3-5 years",
      category: "Finance",
      postedDate: "1 day ago",
      description: "Analyze financial data and provide insights to support business decisions.",
      requirements: ["Finance degree", "Excel proficiency", "CFA preferred", "Analytical mindset"],
      benefits: ["Competitive salary", "Bonus structure", "Health benefits", "Career development"],
      logo: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=100",
      urgent: false
    },
    {
      id: 3,
      title: "Digital Marketing Manager",
      company: "Creative Agency Pro",
      location: "Remote",
      type: "Full-time",
      salary: "$70,000 - $90,000",
      experience: "3-5 years",
      category: "Marketing",
      postedDate: "3 days ago",
      description: "Lead digital marketing campaigns and drive brand awareness across multiple channels.",
      requirements: ["Marketing degree", "Google Ads certified", "SEO/SEM experience", "Analytics skills"],
      benefits: ["Remote work", "Flexible schedule", "Professional development", "Equity options"],
      logo: "https://images.pexels.com/photos/3182773/pexels-photo-3182773.jpeg?auto=compress&cs=tinysrgb&w=100",
      urgent: false
    },
    {
      id: 4,
      title: "Data Scientist",
      company: "Analytics Hub",
      location: "Chicago, IL",
      type: "Full-time",
      salary: "$95,000 - $130,000",
      experience: "3-5 years",
      category: "Technology",
      postedDate: "1 week ago",
      description: "Apply machine learning techniques to extract insights from large datasets.",
      requirements: ["PhD/MS in Data Science", "Python/R proficiency", "ML algorithms", "Statistical analysis"],
      benefits: ["High salary", "Research opportunities", "Conference attendance", "Innovation time"],
      logo: "https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=100",
      urgent: false
    },
    {
      id: 5,
      title: "Registered Nurse",
      company: "City General Hospital",
      location: "Boston, MA",
      type: "Full-time",
      salary: "$75,000 - $95,000",
      experience: "1-3 years",
      category: "Healthcare",
      postedDate: "4 days ago",
      description: "Provide comprehensive patient care in a fast-paced hospital environment.",
      requirements: ["RN license", "BSN preferred", "Patient care experience", "Team collaboration"],
      benefits: ["Sign-on bonus", "Tuition reimbursement", "Comprehensive insurance", "Retirement plan"],
      logo: "https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=100",
      urgent: true
    },
    {
      id: 6,
      title: "Elementary School Teacher",
      company: "Bright Future Academy",
      location: "Austin, TX",
      type: "Full-time",
      salary: "$50,000 - $65,000",
      experience: "Entry Level",
      category: "Education",
      postedDate: "5 days ago",
      description: "Inspire young minds and create engaging learning experiences for elementary students.",
      requirements: ["Teaching degree", "State certification", "Classroom management", "Curriculum development"],
      benefits: ["Summer break", "Pension plan", "Professional development", "Job security"],
      logo: "https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=100",
      urgent: false
    },
    {
      id: 7,
      title: "Mechanical Engineer",
      company: "Industrial Solutions LLC",
      location: "Detroit, MI",
      type: "Full-time",
      salary: "$80,000 - $105,000",
      experience: "3-5 years",
      category: "Engineering",
      postedDate: "1 week ago",
      description: "Design and develop mechanical systems for industrial applications.",
      requirements: ["Mechanical Engineering degree", "CAD software", "Project management", "Problem solving"],
      benefits: ["Engineering bonus", "Health coverage", "401k matching", "Career advancement"],
      logo: "https://images.pexels.com/photos/3184340/pexels-photo-3184340.jpeg?auto=compress&cs=tinysrgb&w=100",
      urgent: false
    },
    {
      id: 8,
      title: "UX Designer",
      company: "Design Studio Pro",
      location: "Remote",
      type: "Contract",
      salary: "$75,000 - $95,000",
      experience: "1-3 years",
      category: "Technology",
      postedDate: "2 days ago",
      description: "Create intuitive user experiences and beautiful interfaces for web and mobile applications.",
      requirements: ["Design degree", "Figma/Sketch", "User research", "Prototyping skills"],
      benefits: ["Remote work", "Creative freedom", "Latest tools", "Portfolio projects"],
      logo: "https://images.pexels.com/photos/3184341/pexels-photo-3184341.jpeg?auto=compress&cs=tinysrgb&w=100",
      urgent: true
    }
  ];

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filters.category === 'All' || job.category === filters.category;
    const matchesLocation = filters.location === 'All' || job.location.includes(filters.location) || 
                           (filters.location === 'Remote' && job.location === 'Remote');
    const matchesExperience = filters.experience === 'All' || job.experience === filters.experience;
    const matchesSalary = filters.salary === 'All' || 
                         (filters.salary === '$40k-60k' && job.salary.includes('$50,000')) ||
                         (filters.salary === '$60k-80k' && (job.salary.includes('$65,000') || job.salary.includes('$75,000'))) ||
                         (filters.salary === '$80k-100k' && (job.salary.includes('$85,000') || job.salary.includes('$95,000'))) ||
                         (filters.salary === '$100k+' && (job.salary.includes('$105,000') || job.salary.includes('$120,000') || job.salary.includes('$130,000')));

    return matchesSearch && matchesCategory && matchesLocation && matchesExperience && matchesSalary;
  });

  const toggleSaveJob = (jobId: number) => {
    setSavedJobs((prev) => 
      prev.includes(jobId) 
        ? prev.filter(id => id !== jobId)
        : [...prev, jobId]
    );
  };

  const resetFilters = () => {
    setFilters({
      category: 'All',
      location: 'All',
      experience: 'All',
      salary: 'All'
    });
    setSearchTerm('');
  };

  return (
    <section id="jobs" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Job Opportunities</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover your next career opportunity with our curated job listings from 
            top companies across various industries.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          {/* Search Bar */}
          <div className="relative mb-6">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search jobs or companies..."
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Filters */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
              <select
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={filters.category}
                onChange={(e) => setFilters({...filters, category: e.target.value})}
              >
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
              <select
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={filters.location}
                onChange={(e) => setFilters({...filters, location: e.target.value})}
              >
                {locations.map(location => (
                  <option key={location} value={location}>{location}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Experience</label>
              <select
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={filters.experience}
                onChange={(e) => setFilters({...filters, experience: e.target.value})}
              >
                {experienceLevels.map(level => (
                  <option key={level} value={level}>{level}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Salary Range</label>
              <select
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={filters.salary}
                onChange={(e) => setFilters({...filters, salary: e.target.value})}
              >
                {salaryRanges.map(range => (
                  <option key={range} value={range}>{range}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex justify-between items-center mt-6">
            <div className="text-sm text-gray-600">
              Showing {filteredJobs.length} of {jobs.length} jobs
            </div>
            <button
              onClick={resetFilters}
              className="text-blue-600 hover:text-blue-700 font-medium text-sm flex items-center"
            >
              <Filter className="w-4 h-4 mr-1" />
              Reset Filters
            </button>
          </div>
        </div>

        {/* Job Listings */}
        <div className="space-y-6 mb-16">
          {filteredJobs.map((job) => (
            <div key={job.id} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
              <div className="p-6">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  {/* Job Info */}
                  <div className="flex-1">
                    <div className="flex items-start gap-4 mb-4">
                      <img
                        src={job.logo}
                        alt={job.company}
                        className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                      />
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="text-xl font-bold text-gray-900 mb-1 flex items-center">
                              {job.title}
                              {job.urgent && (
                                <span className="ml-2 bg-red-100 text-red-800 px-2 py-1 rounded-full text-xs font-medium">
                                  Urgent
                                </span>
                              )}
                            </h3>
                            <div className="flex items-center text-blue-600 font-medium mb-1">
                              <Building className="w-4 h-4 mr-1" />
                              {job.company}
                            </div>
                          </div>
                          <button
                            onClick={() => toggleSaveJob(job.id)}
                            className={`p-2 rounded-lg transition-colors duration-200 ${
                              savedJobs.includes(job.id)
                                ? 'bg-yellow-100 text-yellow-600'
                                : 'bg-gray-100 text-gray-400 hover:text-gray-600'
                            }`}
                          >
                            <Bookmark className="w-5 h-5" />
                          </button>
                        </div>

                        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-3">
                          <div className="flex items-center">
                            <MapPin className="w-4 h-4 mr-1" />
                            {job.location}
                          </div>
                          <div className="flex items-center">
                            <Briefcase className="w-4 h-4 mr-1" />
                            {job.type}
                          </div>
                          <div className="flex items-center">
                            <DollarSign className="w-4 h-4 mr-1" />
                            {job.salary}
                          </div>
                          <div className="flex items-center">
                            <Users className="w-4 h-4 mr-1" />
                            {job.experience}
                          </div>
                          <div className="flex items-center">
                            <Clock className="w-4 h-4 mr-1" />
                            {job.postedDate}
                          </div>
                        </div>

                        <p className="text-gray-700 mb-4 leading-relaxed">{job.description}</p>

                        <div className="flex flex-wrap gap-2 mb-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800`}>
                            {job.category}
                          </span>
                          {job.requirements.slice(0, 3).map((req, index) => (
                            <span key={index} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs">
                              {req}
                            </span>
                          ))}
                        </div>

                        <div className="flex flex-wrap gap-2">
                          {job.benefits.slice(0, 4).map((benefit, index) => (
                            <span key={index} className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs">
                              {benefit}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row lg:flex-col gap-3 lg:w-40">
                    <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200 flex items-center justify-center">
                      Apply Now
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
        </div>

        {/* No Results */}
        {filteredJobs.length === 0 && (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No jobs found</h3>
            <p className="text-gray-600 mb-6">Try adjusting your filters or search terms to find more opportunities.</p>
            <button
              onClick={resetFilters}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Career Resources */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Career Resources</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-blue-600" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Resume Building</h4>
              <p className="text-gray-600 text-sm">Professional resume writing and optimization services to help you stand out.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Briefcase className="w-8 h-8 text-green-600" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Interview Prep</h4>
              <p className="text-gray-600 text-sm">Mock interviews and coaching to boost your confidence and success rate.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <DollarSign className="w-8 h-8 text-yellow-600" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Salary Negotiation</h4>
              <p className="text-gray-600 text-sm">Learn how to negotiate better compensation packages and benefits.</p>
            </div>
          </div>
        </div>

        {/* Placement Statistics */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-8 text-white">
          <h3 className="text-3xl font-bold text-center mb-8">Our Placement Success</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">95%</div>
              <div className="text-blue-100">Placement Rate</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">2000+</div>
              <div className="text-blue-100">Jobs Filled</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="text-blue-100">Partner Companies</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">$75k</div>
              <div className="text-blue-100">Average Starting Salary</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Jobs;