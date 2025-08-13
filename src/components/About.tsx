import React from 'react';
import { Award, Users, BookOpen, Target, CheckCircle } from 'lucide-react';

const About = () => {
  const team = [
    {
      name: "Dr. Sarah Johnson",
      role: "Founder & Director",
      image: "https://images.pexels.com/photos/3748221/pexels-photo-3748221.jpeg?auto=compress&cs=tinysrgb&w=400",
      bio: "PhD in Education with 20+ years experience"
    },
    {
      name: "Prof. Michael Chen",
      role: "Academic Director",
      image: "https://images.pexels.com/photos/3777943/pexels-photo-3777943.jpeg?auto=compress&cs=tinysrgb&w=400",
      bio: "Expert in International Education Programs"
    },
    {
      name: "Ms. Emily Rodriguez",
      role: "Career Counselor",
      image: "https://images.pexels.com/photos/3762800/pexels-photo-3762800.jpeg?auto=compress&cs=tinysrgb&w=400",
      bio: "Specialized in Career Development & Placement"
    }
  ];

  const achievements = [
    "Established partnerships with 50+ universities worldwide",
    "100% visa success rate for study abroad programs",
    "Over 2000 successful internship placements",
    "95% job placement rate within 6 months",
    "Recognized as 'Best Educational Consultant' 2023"
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">About Education Academy</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            For over 15 years, we've been dedicated to empowering students and professionals 
            with quality education, career guidance, and international opportunities.
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-12 mb-20">
          <div className="bg-blue-50 p-8 rounded-2xl">
            <Target className="w-12 h-12 text-blue-600 mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
            <p className="text-gray-700 leading-relaxed">
              To provide comprehensive educational services that bridge the gap between academic 
              learning and professional success, ensuring every student reaches their full potential 
              through personalized guidance and world-class opportunities.
            </p>
          </div>

          <div className="bg-yellow-50 p-8 rounded-2xl">
            <Award className="w-12 h-12 text-yellow-600 mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
            <p className="text-gray-700 leading-relaxed">
              To be the leading educational partner globally, recognized for excellence in student 
              development, innovative teaching methods, and successful career outcomes that 
              transform lives and contribute to society.
            </p>
          </div>
        </div>

        {/* Achievements */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">Our Achievements</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {achievements.map((achievement, index) => (
              <div key={index} className="flex items-start space-x-3 p-6 bg-green-50 rounded-xl">
                <CheckCircle className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
                <span className="text-gray-700 font-medium">{achievement}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Team Section */}
        <div>
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">Meet Our Team</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div key={index} className="text-center group">
                <div className="relative mb-6">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-48 h-48 rounded-full mx-auto object-cover shadow-lg group-hover:shadow-xl transition-shadow duration-300"
                  />
                  <div className="absolute inset-0 rounded-full bg-blue-600 opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h4>
                <p className="text-blue-600 font-medium mb-3">{member.role}</p>
                <p className="text-gray-600 text-sm">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-20 bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-8 text-white">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <Users className="w-8 h-8 mx-auto mb-3 opacity-80" />
              <div className="text-3xl font-bold">15+</div>
              <div className="text-sm opacity-90">Years Experience</div>
            </div>
            <div>
              <BookOpen className="w-8 h-8 mx-auto mb-3 opacity-80" />
              <div className="text-3xl font-bold">5000+</div>
              <div className="text-sm opacity-90">Students Guided</div>
            </div>
            <div>
              <Award className="w-8 h-8 mx-auto mb-3 opacity-80" />
              <div className="text-3xl font-bold">50+</div>
              <div className="text-sm opacity-90">Partner Universities</div>
            </div>
            <div>
              <Target className="w-8 h-8 mx-auto mb-3 opacity-80" />
              <div className="text-3xl font-bold">95%</div>
              <div className="text-sm opacity-90">Success Rate</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;