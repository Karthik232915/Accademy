import React, { useState } from 'react';
import { Globe, MapPin, GraduationCap, DollarSign, Calendar, Users, Star, ArrowRight, CheckCircle, Book } from 'lucide-react';

const StudyAbroad = () => {
  const [selectedCountry, setSelectedCountry] = useState('usa');

  const countries = {
    usa: {
      name: "United States",
      flag: "🇺🇸",
      description: "World-class education system with diverse opportunities",
      universities: 150,
      avgCost: "$25,000 - $55,000",
      duration: "2-4 years",
      intakeMonths: ["August", "January", "May"],
      image: "https://images.pexels.com/photos/2190283/pexels-photo-2190283.jpeg?auto=compress&cs=tinysrgb&w=800",
      topUniversities: ["Harvard University", "MIT", "Stanford University", "UC Berkeley"],
      popularPrograms: ["Computer Science", "Business Administration", "Engineering", "Medicine"],
      requirements: ["TOEFL/IELTS", "GRE/GMAT", "Transcripts", "LOR", "SOP"],
      scholarships: ["Fulbright", "Merit-based", "Need-based", "Graduate Assistantships"]
    },
    uk: {
      name: "United Kingdom",
      flag: "🇬🇧",
      description: "Historic universities with excellent academic reputation",
      universities: 120,
      avgCost: "$20,000 - $45,000",
      duration: "1-3 years",
      intakeMonths: ["September", "January"],
      image: "https://images.pexels.com/photos/2190284/pexels-photo-2190284.jpeg?auto=compress&cs=tinysrgb&w=800",
      topUniversities: ["Oxford University", "Cambridge University", "Imperial College", "UCL"],
      popularPrograms: ["Business", "Law", "Engineering", "Arts & Humanities"],
      requirements: ["IELTS", "Academic Transcripts", "Personal Statement", "References"],
      scholarships: ["Chevening", "Commonwealth", "University Scholarships", "GREAT Scholarships"]
    },
    canada: {
      name: "Canada",
      flag: "🇨🇦",
      description: "High quality education with immigration opportunities",
      universities: 95,
      avgCost: "$15,000 - $35,000",
      duration: "1-4 years",
      intakeMonths: ["September", "January", "May"],
      image: "https://images.pexels.com/photos/2190285/pexels-photo-2190285.jpeg?auto=compress&cs=tinysrgb&w=800",
      topUniversities: ["University of Toronto", "UBC", "McGill University", "McMaster University"],
      popularPrograms: ["Engineering", "Healthcare", "Business", "Computer Science"],
      requirements: ["IELTS/TOEFL", "Transcripts", "SOP", "LOR", "Portfolio (if required)"],
      scholarships: ["Vanier CGS", "Provincial Scholarships", "University Awards", "Merit Scholarships"]
    },
    australia: {
      name: "Australia",
      flag: "🇦🇺",
      description: "Innovative education system in a vibrant environment",
      universities: 85,
      avgCost: "$18,000 - $42,000",
      duration: "1-4 years",
      intakeMonths: ["February", "July"],
      image: "https://images.pexels.com/photos/2190286/pexels-photo-2190286.jpeg?auto=compress&cs=tinysrgb&w=800",
      topUniversities: ["University of Melbourne", "ANU", "University of Sydney", "UNSW"],
      popularPrograms: ["Engineering", "Business", "Health Sciences", "IT"],
      requirements: ["IELTS", "Academic Records", "Statement of Purpose", "Work Experience"],
      scholarships: ["Australia Awards", "Research Training Program", "University Scholarships", "Endeavour Awards"]
    },
    germany: {
      name: "Germany",
      flag: "🇩🇪",
      description: "High-quality education with low or no tuition fees",
      universities: 75,
      avgCost: "$1,500 - $15,000",
      duration: "2-3 years",
      intakeMonths: ["October", "April"],
      image: "https://images.pexels.com/photos/2190287/pexels-photo-2190287.jpeg?auto=compress&cs=tinysrgb&w=800",
      topUniversities: ["Technical University of Munich", "Heidelberg University", "LMU Munich", "KIT"],
      popularPrograms: ["Engineering", "Sciences", "Economics", "Computer Science"],
      requirements: ["German/English Proficiency", "Academic Certificates", "Motivation Letter", "CV"],
      scholarships: ["DAAD", "Deutschland Stipendium", "Erasmus+", "University Scholarships"]
    },
    singapore: {
      name: "Singapore",
      flag: "🇸🇬",
      description: "Asian education hub with global recognition",
      universities: 25,
      avgCost: "$12,000 - $35,000",
      duration: "1-2 years",
      intakeMonths: ["August", "January"],
      image: "https://images.pexels.com/photos/2190288/pexels-photo-2190288.jpeg?auto=compress&cs=tinysrgb&w=800",
      topUniversities: ["NUS", "NTU", "SMU", "SUTD"],
      popularPrograms: ["Business", "Engineering", "Computer Science", "Finance"],
      requirements: ["TOEFL/IELTS", "Transcripts", "Essays", "Recommendations"],
      scholarships: ["Singapore Government Scholarships", "University Scholarships", "Corporate Scholarships", "Merit Awards"]
    }
  };

  const services = [
    {
      icon: Book,
      title: "University Selection",
      description: "Personalized guidance to choose the best universities based on your profile, preferences, and career goals."
    },
    {
      icon: GraduationCap,
      title: "Application Support",
      description: "Complete assistance with application forms, essays, and document preparation for multiple universities."
    },
    {
      icon: CheckCircle,
      title: "Visa Assistance",
      description: "Expert guidance through the visa application process with high success rates and quick processing."
    },
    {
      icon: DollarSign,
      title: "Scholarship Guidance",
      description: "Identify and apply for scholarships, grants, and financial aid opportunities to reduce costs."
    }
  ];

  const testimonials = [
    {
      name: "Priya Sharma",
      university: "Stanford University, USA",
      program: "MS Computer Science",
      image: "https://images.pexels.com/photos/3748221/pexels-photo-3748221.jpeg?auto=compress&cs=tinysrgb&w=200",
      quote: "The guidance I received was exceptional. From university selection to visa approval, every step was handled professionally."
    },
    {
      name: "Raj Patel",
      university: "University of Toronto, Canada",
      program: "MBA",
      image: "https://images.pexels.com/photos/3777943/pexels-photo-3777943.jpeg?auto=compress&cs=tinysrgb&w=200",
      quote: "Thanks to their scholarship guidance, I secured a 70% scholarship for my MBA program. Highly recommended!"
    },
    {
      name: "Ananya Kumar",
      university: "University of Melbourne, Australia",
      program: "MS Data Science",
      image: "https://images.pexels.com/photos/3762800/pexels-photo-3762800.jpeg?auto=compress&cs=tinysrgb&w=200",
      quote: "Professional service with 100% visa success rate. They made my dream of studying abroad come true."
    }
  ];

  const process = [
    { step: 1, title: "Profile Evaluation", description: "Comprehensive assessment of academic background and career goals" },
    { step: 2, title: "University Shortlisting", description: "Personalized university recommendations based on your profile" },
    { step: 3, title: "Application Preparation", description: "Complete support for applications, essays, and documentation" },
    { step: 4, title: "Visa Processing", description: "Expert assistance with visa applications and interview preparation" },
    { step: 5, title: "Pre-departure Support", description: "Orientation, accommodation, and travel assistance" }
  ];

  return (
    <section id="study-abroad" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Study Abroad Programs</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Turn your dream of international education into reality with our comprehensive 
            study abroad consultation and support services.
          </p>
        </div>

        {/* Country Selection */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {Object.entries(countries).map(([key, country]) => (
            <button
              key={key}
              onClick={() => setSelectedCountry(key)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-full font-medium transition-all duration-200 ${
                selectedCountry === key
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <span className="text-2xl">{country.flag}</span>
              <span>{country.name}</span>
            </button>
          ))}
        </div>

        {/* Country Details */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-16">
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="relative">
              <img
                src={countries[selectedCountry].image}
                alt={countries[selectedCountry].name}
                className="w-full h-80 lg:h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-600/80 to-transparent"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <div className="flex items-center space-x-3 mb-2">
                  <span className="text-4xl">{countries[selectedCountry].flag}</span>
                  <h3 className="text-3xl font-bold">{countries[selectedCountry].name}</h3>
                </div>
                <p className="text-blue-100">{countries[selectedCountry].description}</p>
              </div>
            </div>

            <div className="p-8">
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <GraduationCap className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-gray-900">{countries[selectedCountry].universities}+</div>
                  <div className="text-sm text-gray-600">Universities</div>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <DollarSign className="w-8 h-8 text-green-600 mx-auto mb-2" />
                  <div className="text-lg font-bold text-gray-900">{countries[selectedCountry].avgCost}</div>
                  <div className="text-sm text-gray-600">Annual Cost</div>
                </div>
                <div className="text-center p-4 bg-yellow-50 rounded-lg">
                  <Calendar className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
                  <div className="text-lg font-bold text-gray-900">{countries[selectedCountry].duration}</div>
                  <div className="text-sm text-gray-600">Duration</div>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <Users className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                  <div className="text-lg font-bold text-gray-900">{countries[selectedCountry].intakeMonths.length}</div>
                  <div className="text-sm text-gray-600">Intake Seasons</div>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Top Universities</h4>
                  <div className="flex flex-wrap gap-2">
                    {countries[selectedCountry].topUniversities.map((uni, index) => (
                      <span key={index} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                        {uni}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Popular Programs</h4>
                  <div className="flex flex-wrap gap-2">
                    {countries[selectedCountry].popularPrograms.map((program, index) => (
                      <span key={index} className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                        {program}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Entry Requirements</h4>
                  <div className="space-y-2">
                    {countries[selectedCountry].requirements.map((req, index) => (
                      <div key={index} className="flex items-center">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                        <span className="text-gray-700 text-sm">{req}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Scholarship Opportunities</h4>
                  <div className="flex flex-wrap gap-2">
                    {countries[selectedCountry].scholarships.map((scholarship, index) => (
                      <span key={index} className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm">
                        {scholarship}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 flex gap-4">
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200 flex items-center">
                  Apply Now
                  <ArrowRight className="ml-2 w-4 h-4" />
                </button>
                <button className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200">
                  Get Consultation
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Services */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">Our Services</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <div key={index} className="text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="w-8 h-8 text-blue-600" />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">{service.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Process */}
        <div className="bg-gray-50 rounded-2xl p-8 mb-16">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">Our Process</h3>
          <div className="grid md:grid-cols-5 gap-6">
            {process.map((item, index) => (
              <div key={index} className="text-center relative">
                <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-xl">{item.step}</span>
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">{item.title}</h4>
                <p className="text-gray-600 text-sm">{item.description}</p>
                
                {index < process.length - 1 && (
                  <ArrowRight className="hidden md:block absolute top-8 -right-3 w-6 h-6 text-blue-300" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div>
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">Success Stories</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-center mb-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    <p className="text-blue-600 text-sm font-medium">{testimonial.program}</p>
                    <p className="text-gray-600 text-sm">{testimonial.university}</p>
                  </div>
                </div>
                
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                
                <p className="text-gray-700 italic leading-relaxed">"{testimonial.quote}"</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-8 text-center text-white">
          <h3 className="text-3xl font-bold mb-4">Ready to Study Abroad?</h3>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto text-lg">
            Start your international education journey today with our expert guidance 
            and comprehensive support services.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-3 rounded-lg font-medium transition-colors duration-200">
              Free Consultation
            </button>
            <button className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-3 rounded-lg font-medium transition-colors duration-200">
              Download Guide
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StudyAbroad;