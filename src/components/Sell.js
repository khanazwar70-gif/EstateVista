import React from 'react';

function Sell() {
  // Sample selling benefits
  const sellingBenefits = [
    {
      id: 1,
      title: 'Pakistan Market Analysis',
      description: 'Get a comprehensive analysis of your property\'s value based on current Pakistani real estate market trends and comparable sales in your area.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      )
    },
    {
      id: 2,
      title: 'Professional Photography',
      description: 'Showcase your Pakistani property with high-quality professional photography that highlights its best features and attracts local buyers.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      )
    },
    {
      id: 3,
      title: 'Strategic Marketing in Pakistan',
      description: 'Your property will be marketed across multiple Pakistani platforms including Zameen.com, Graana, and social media to reach the largest pool of potential local buyers.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
        </svg>
      )
    },
    {
      id: 4,
      title: 'Negotiation Expertise',
      description: 'Our experienced Pakistani agents will negotiate on your behalf to secure the best possible price in PKR for your property, handling all documentation according to local regulations.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      )
    }
  ];

  // Sample testimonials
  const testimonials = [
    {
      id: 1,
      quote: "EstateVista sold my home in DHA Phase 5 in just 2 weeks for above asking price. Their marketing strategy on Pakistani platforms and professional photography made all the difference.",
      author: "Ahmed Khan",
      location: "Lahore",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80"
    },
    {
      id: 2,
      quote: "I was impressed by how smooth the entire selling process was for my apartment in F-7. My agent handled everything professionally according to Pakistani regulations and kept me informed every step of the way.",
      author: "Fatima Malik",
      location: "Islamabad",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80"
    }
  ];

  return (
    <div className="flex flex-col">
      {/* Hero section with background image */}
      <div 
        className="relative flex flex-col items-center justify-center py-20 px-10 text-white"
        style={{
          backgroundImage: 'linear-gradient(rgba(12, 28, 23, 0.7), rgba(12, 28, 23, 0.7)), url(https://images.unsplash.com/photo-1560520031-3a4dc4e9de0c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1500&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          minHeight: '400px'
        }}
      >
        <h1 className="text-4xl font-bold mb-4 text-center">Sell Your Property in Pakistan with Confidence</h1>
        <p className="text-xl mb-8 text-center max-w-2xl">Our experienced Pakistani agents will help you get the best price in PKR for your property with a stress-free selling experience in any major city.</p>
        
        {/* CTA buttons */}
        <div className="flex flex-wrap gap-4 justify-center">
          <button className="px-8 py-3 bg-[#46a080] text-white rounded-lg font-medium hover:bg-[#3a8a6d] transition-colors">
            Get a Free Property Valuation
          </button>
          <button className="px-8 py-3 bg-white text-[#0c1c17] rounded-lg font-medium hover:bg-[#f0f0f0] transition-colors">
            Speak to a Pakistani Agent
          </button>
        </div>
      </div>

      {/* Why sell with us section */}
      <div className="py-12 px-10">
        <h2 className="text-2xl font-bold text-[#0c1c17] mb-8 text-center">Why Sell With EstateVista in Pakistan?</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {sellingBenefits.map(benefit => (
            <div key={benefit.id} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="text-[#46a080] mb-4">
                {benefit.icon}
              </div>
              <h3 className="text-xl font-bold text-[#0c1c17] mb-2">{benefit.title}</h3>
              <p className="text-gray-600">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Selling process section */}
      <div className="bg-[#e6f4ef] py-12 px-10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold text-[#0c1c17] mb-8 text-center">Our Pakistan Property Selling Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="bg-white p-6 rounded-xl relative">
              <div className="absolute -top-4 -left-4 w-10 h-10 rounded-full bg-[#46a080] text-white flex items-center justify-center font-bold text-xl">1</div>
              <h3 className="text-xl font-bold text-[#0c1c17] mb-2 mt-2">Property Valuation</h3>
              <p className="text-gray-600">We'll assess your property's value based on location, housing society, condition, and current Pakistani market trends.</p>
            </div>
            <div className="bg-white p-6 rounded-xl relative">
              <div className="absolute -top-4 -left-4 w-10 h-10 rounded-full bg-[#46a080] text-white flex items-center justify-center font-bold text-xl">2</div>
              <h3 className="text-xl font-bold text-[#0c1c17] mb-2 mt-2">Preparation & Marketing</h3>
              <p className="text-gray-600">We'll prepare your property for sale with professional photography and create a marketing strategy targeting Pakistani buyers through local platforms.</p>
            </div>
            <div className="bg-white p-6 rounded-xl relative">
              <div className="absolute -top-4 -left-4 w-10 h-10 rounded-full bg-[#46a080] text-white flex items-center justify-center font-bold text-xl">3</div>
              <h3 className="text-xl font-bold text-[#0c1c17] mb-2 mt-2">Showings & Offers</h3>
              <p className="text-gray-600">We'll coordinate showings with potential buyers and help you evaluate and negotiate offers.</p>
            </div>
            <div className="bg-white p-6 rounded-xl relative">
              <div className="absolute -top-4 -left-4 w-10 h-10 rounded-full bg-[#46a080] text-white flex items-center justify-center font-bold text-xl">4</div>
              <h3 className="text-xl font-bold text-[#0c1c17] mb-2 mt-2">Closing</h3>
              <p className="text-gray-600">We'll guide you through the closing process, handling all legal paperwork according to Pakistani property laws and ensuring a smooth transaction.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Home preparation tips */}
      <div className="py-12 px-10">
        <h2 className="text-2xl font-bold text-[#0c1c17] mb-8 text-center">Preparing Your Pakistani Home for Sale</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h3 className="text-xl font-bold text-[#0c1c17] mb-4">Enhance Curb Appeal</h3>
            <ul className="text-gray-600 space-y-2">
              <li className="flex items-start">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-[#46a080] mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Maintain landscaping and lawn
              </li>
              <li className="flex items-start">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-[#46a080] mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Clean exterior surfaces
              </li>
              <li className="flex items-start">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-[#46a080] mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Add fresh paint to front door
              </li>
            </ul>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h3 className="text-xl font-bold text-[#0c1c17] mb-4">Declutter & Clean</h3>
            <ul className="text-gray-600 space-y-2">
              <li className="flex items-start">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-[#46a080] mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Remove personal items
              </li>
              <li className="flex items-start">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-[#46a080] mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Deep clean all rooms
              </li>
              <li className="flex items-start">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-[#46a080] mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Organize closets and storage
              </li>
            </ul>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h3 className="text-xl font-bold text-[#0c1c17] mb-4">Make Minor Repairs</h3>
            <ul className="text-gray-600 space-y-2">
              <li className="flex items-start">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-[#46a080] mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Fix leaky faucets
              </li>
              <li className="flex items-start">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-[#46a080] mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Touch up paint
              </li>
              <li className="flex items-start">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-[#46a080] mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Replace burnt-out light bulbs
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Testimonials */}
      <div className="bg-[#e6f4ef] py-12 px-10">
        <h2 className="text-2xl font-bold text-[#0c1c17] mb-8 text-center">What Our Pakistani Sellers Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {testimonials.map(testimonial => (
            <div key={testimonial.id} className="bg-white p-6 rounded-xl shadow-sm">
              <div className="flex text-yellow-400 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-600 mb-4">"{testimonial.quote}"</p>
              <div className="flex items-center">
                <div className="w-12 h-12 rounded-full overflow-hidden mr-4">
                  <img src={testimonial.image} alt={testimonial.author} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="font-bold text-[#0c1c17]">{testimonial.author}</h4>
                  <p className="text-sm text-gray-500">{testimonial.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Call to action */}
      <div className="py-12 px-10 text-center">
        <h2 className="text-2xl font-bold text-[#0c1c17] mb-4">Ready to Sell Your Property in Pakistan?</h2>
        <p className="text-gray-600 mb-8 max-w-2xl mx-auto">Contact us today for a free, no-obligation property valuation and consultation with our Pakistani real estate experts.</p>
        <button className="px-8 py-3 bg-[#46a080] text-white rounded-lg font-medium hover:bg-[#3a8a6d] transition-colors">
          Get Started
        </button>
      </div>
    </div>
  );
}

export default Sell;