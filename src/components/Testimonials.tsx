import React, { useState, useEffect } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const Testimonials = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Software Engineer at Google",
      image: "https://images.pexels.com/photos/3748221/pexels-photo-3748221.jpeg?auto=compress&cs=tinysrgb&w=300",
      quote: "Education Academy transformed my career! Their tuition classes helped me excel in my computer science degree, and their career guidance landed me my dream job at Google. The personalized attention and industry connections made all the difference.",
      rating: 5,
      service: "Tuition & Career Guidance"
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "MBA Student at Stanford",
      image: "https://images.pexels.com/photos/3777943/pexels-photo-3777943.jpeg?auto=compress&cs=tinysrgb&w=300",
      quote: "The study abroad consultation was exceptional. They guided me through the entire Stanford MBA application process, helped secure scholarships, and made my transition to the US seamless. I couldn't have done it without their expertise.",
      rating: 5,
      service: "Study Abroad Consultation"
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      role: "Marketing Manager at Tesla",
      image: "https://images.pexels.com/photos/3762800/pexels-photo-3762800.jpeg?auto=compress&cs=tinysrgb&w=300",
      quote: "The internship program at Education Academy was a game-changer. I gained real-world experience at a top marketing agency, which directly led to my current role at Tesla. Their industry connections are unmatched.",
      rating: 5,
      service: "Internship Program"
    },
    {
      id: 4,
      name: "David Kim",
      role: "Data Scientist at Microsoft",
      image: "https://images.pexels.com/photos/3785077/pexels-photo-3785077.jpeg?auto=compress&cs=tinysrgb&w=300",
      quote: "Their project guidance service was invaluable for my final year thesis. The mentors provided expert technical support and helped me develop a machine learning project that impressed recruiters and led to my Microsoft offer.",
      rating: 5,
      service: "Academic Project Guidance"
    },
    {
      id: 5,
      name: "Priya Sharma",
      role: "Financial Analyst at Goldman Sachs",
      image: "https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=300",
      quote: "From resume building to interview preparation, Education Academy's job placement service covered everything. Their mock interviews and salary negotiation coaching helped me secure a competitive offer at Goldman Sachs.",
      rating: 5,
      service: "Job Placement"
    },
    {
      id: 6,
      name: "James Wilson",
      role: "PhD Student at Oxford",
      image: "https://images.pexels.com/photos/3778876/pexels-photo-3778876.jpeg?auto=compress&cs=tinysrgb&w=300",
      quote: "Studying at Oxford was always my dream, but seemed impossible. Education Academy made it reality by guiding me through the complex application process, helping with scholarships, and preparing me for the interview. Forever grateful!",
      rating: 5,
      service: "Study Abroad Consultation"
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 3000); // Auto-advance every 5 seconds
    return () => clearInterval(timer);
  }, []);

  const getVisibleTestimonials = () => {
    const testimonialsCopy = [...testimonials, ...testimonials]; // Duplicate for seamless loop
    return testimonialsCopy.slice(currentSlide, currentSlide + 3);
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Student Success Stories</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Hear from our students who have achieved their dreams with our guidance and support. 
            Their success is our greatest achievement.
          </p>
        </div>

        {/* Testimonials Carousel */}
        <div className="relative">
          <div className="overflow-hidden">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * (100 / 3)}%)` }}
            >
              {testimonials.concat(testimonials).map((testimonial, index) => (
                <div key={`${testimonial.id}-${index}`} className="w-full md:w-1/3 flex-shrink-0 px-4">
                  <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 h-full relative">
                    {/* Quote Icon */}
                    <div className="absolute top-4 right-4 text-blue-100">
                      <Quote className="w-12 h-12" />
                    </div>

                    {/* Rating */}
                    <div className="flex mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                      ))}
                    </div>

                    {/* Quote */}
                    <blockquote className="text-gray-700 leading-relaxed mb-6 italic">
                      "{testimonial.quote}"
                    </blockquote>

                    {/* Author Info */}
                    <div className="flex items-center">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-16 h-16 rounded-full object-cover mr-4 shadow-md"
                      />
                      <div>
                        <h4 className="font-bold text-gray-900 text-lg">{testimonial.name}</h4>
                        <p className="text-blue-600 font-medium text-sm">{testimonial.role}</p>
                        <p className="text-gray-500 text-xs mt-1">{testimonial.service}</p>
                      </div>
                    </div>

                    {/* Service Badge */}
                    <div className="absolute bottom-4 right-4">
                      <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-medium">
                        Verified Review
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-white hover:bg-gray-50 rounded-full p-3 shadow-lg transition-all duration-200 z-10"
          >
            <ChevronLeft className="w-6 h-6 text-gray-600" />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-white hover:bg-gray-50 rounded-full p-3 shadow-lg transition-all duration-200 z-10"
          >
            <ChevronRight className="w-6 h-6 text-gray-600" />
          </button>

          {/* Indicators */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-200 ${
                  currentSlide === index ? 'bg-blue-600 w-8' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Statistics */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="text-3xl font-bold text-blue-600 mb-2">5000+</div>
            <div className="text-gray-600 font-medium">Happy Students</div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="text-3xl font-bold text-green-600 mb-2">98%</div>
            <div className="text-gray-600 font-medium">Success Rate</div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="text-3xl font-bold text-yellow-600 mb-2">4.9/5</div>
            <div className="text-gray-600 font-medium">Average Rating</div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="text-3xl font-bold text-purple-600 mb-2">15+</div>
            <div className="text-gray-600 font-medium">Years Experience</div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-8 text-center text-white">
          <h3 className="text-2xl font-bold mb-4">Ready to Write Your Success Story?</h3>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
            Join thousands of students who have achieved their dreams with Education Academy. 
            Your success story could be next!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-3 rounded-lg font-medium transition-colors duration-200">
              Start Your Journey
            </button>
            <button className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-3 rounded-lg font-medium transition-colors duration-200">
              View All Reviews
            </button>
          </div>
        </div>

        {/* Review Summary */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center bg-white rounded-full px-6 py-3 shadow-lg">
            <div className="flex items-center mr-4">
              <Star className="w-5 h-5 text-yellow-400 fill-current" />
              <Star className="w-5 h-5 text-yellow-400 fill-current" />
              <Star className="w-5 h-5 text-yellow-400 fill-current" />
              <Star className="w-5 h-5 text-yellow-400 fill-current" />
              <Star className="w-5 h-5 text-yellow-400 fill-current" />
            </div>
            <div className="text-gray-700">
              <span className="font-bold">4.9/5</span> based on <span className="font-bold">2,547</span> reviews
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;