import React from 'react';

function FindAnAgent() {
  // Sample agent data
  const agents = [
    {
      id: 1,
      name: 'Ayesha Khan',
      specialty: 'DHA Properties',
      experience: '8 years',
      rating: 4.9,
      reviews: 127,
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80'
    },
    {
      id: 2,
      name: 'Faisal Ahmed',
      specialty: 'Luxury Villas',
      experience: '12 years',
      rating: 4.8,
      reviews: 215,
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80'
    },
    {
      id: 3,
      name: 'Sana Malik',
      specialty: 'First-time Buyers',
      experience: '5 years',
      rating: 4.7,
      reviews: 89,
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80'
    },
    {
      id: 4,
      name: 'Imran Qureshi',
      specialty: 'Commercial Properties',
      experience: '15 years',
      rating: 4.9,
      reviews: 178,
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80'
    },
    {
      id: 5,
      name: 'Zainab Hassan',
      specialty: 'Bahria Town Properties',
      experience: '7 years',
      rating: 4.6,
      reviews: 112,
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80'
    },
    {
      id: 6,
      name: 'Azwar Rafiq',
      specialty: 'Investment Properties',
      experience: '10 years',
      rating: 4.8,
      reviews: 143,
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80'
    }
  ];

  return (
    <div className="flex flex-col">
      {/* Hero section with background image */}
      <div 
        className="relative flex flex-col items-center justify-center py-20 px-10 text-white"
        style={{
          backgroundImage: 'linear-gradient(rgba(12, 28, 23, 0.7), rgba(12, 28, 23, 0.7)), url(https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-1.2.1&auto=format&fit=crop&w=1500&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          minHeight: '400px'
        }}
      >
        <h1 className="text-4xl font-bold mb-4 text-center">Find Your Perfect Pakistani Real Estate Agent</h1>
        <p className="text-xl mb-8 text-center max-w-2xl">Our experienced agents are ready to help you find your dream property in Pakistan or sell your property for the best price in PKR.</p>
        
        {/* Search bar */}
        <div className="w-full max-w-2xl">
          <div className="flex w-full rounded-xl overflow-hidden bg-white">
            <input
              type="text"
              placeholder="Search by name, specialty, or city (Karachi, Lahore, Islamabad)"
              className="flex-1 px-4 py-3 text-[#0c1c17] focus:outline-none"
              defaultValue=""
            />
            <button className="bg-[#46a080] text-white px-6 py-3 font-medium">
              Search
            </button>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="py-12 px-10">
        <h2 className="text-2xl font-bold text-[#0c1c17] mb-8">Our Top Pakistani Real Estate Agents</h2>
        
        {/* Filters */}
        <div className="flex flex-wrap gap-4 mb-8">
          <button className="px-4 py-2 bg-[#e6f4ef] text-[#46a080] rounded-lg font-medium">All Agents</button>
          <button className="px-4 py-2 bg-white border border-gray-200 text-[#0c1c17] rounded-lg font-medium">DHA</button>
          <button className="px-4 py-2 bg-white border border-gray-200 text-[#0c1c17] rounded-lg font-medium">Commercial</button>
          <button className="px-4 py-2 bg-white border border-gray-200 text-[#0c1c17] rounded-lg font-medium">Bahria Town</button>
          <button className="px-4 py-2 bg-white border border-gray-200 text-[#0c1c17] rounded-lg font-medium">First-time Buyers</button>
        </div>
        
        {/* Agent grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {agents.map(agent => (
            <div key={agent.id} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <div className="aspect-w-16 aspect-h-9 relative h-48">
                <img 
                  src={agent.image} 
                  alt={agent.name}
                  className="w-full h-full object-cover" 
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-[#0c1c17] mb-2">{agent.name}</h3>
                <p className="text-[#46a080] font-medium mb-4">{agent.specialty}</p>
                <div className="flex items-center mb-4">
                  <div className="flex text-yellow-400 mr-2">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill={i < Math.floor(agent.rating) ? 'currentColor' : 'none'}>
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <span className="text-[#0c1c17]">{agent.rating} ({agent.reviews} reviews)</span>
                </div>
                <div className="flex items-center text-gray-600 mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>{agent.experience} experience</span>
                </div>
                <button className="w-full py-3 bg-[#e6f4ef] text-[#46a080] rounded-lg font-medium hover:bg-[#d1ebe2] transition-colors">
                  Contact Agent
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Why choose our agents section */}
      <div className="bg-[#e6f4ef] py-12 px-10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold text-[#0c1c17] mb-8 text-center">Why Choose Our Pakistani Agents?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl">
              <div className="text-[#46a080] mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#0c1c17] mb-2">Trusted Pakistani Professionals</h3>
              <p className="text-gray-600">All our agents are experienced in Pakistani real estate markets, thoroughly vetted, and knowledgeable about local property laws to ensure you receive the highest quality service.</p>
            </div>
            <div className="bg-white p-6 rounded-xl">
              <div className="text-[#46a080] mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#0c1c17] mb-2">Fast Results</h3>
              <p className="text-gray-600">Our agents work efficiently with Pakistani housing societies like DHA and Bahria Town to help you buy or sell properties quickly without sacrificing attention to detail.</p>
            </div>
            <div className="bg-white p-6 rounded-xl">
              <div className="text-[#46a080] mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#0c1c17] mb-2">Value-Driven</h3>
              <p className="text-gray-600">Our agents are committed to getting you the best deal possible in PKR, whether you're buying your dream property in Karachi, Lahore, or Islamabad, or selling your existing property.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonials section */}
      <div className="py-12 px-10">
        <h2 className="text-2xl font-bold text-[#0c1c17] mb-8 text-center">What Our Pakistani Clients Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="flex text-yellow-400 mb-4">
              {[...Array(5)].map((_, i) => (
                <svg key={i} xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <p className="text-gray-600 mb-4">"Ayesha was amazing throughout our entire property buying process in DHA Phase 5. As first-time buyers in Lahore, we had many questions about Pakistani property laws, and she was always patient and informative. We found our dream home thanks to her expertise!"</p>
            <div className="flex items-center">
              <div className="w-12 h-12 rounded-full overflow-hidden mr-4">
                <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80" alt="Client" className="w-full h-full object-cover" />
              </div>
              <div>
                <h4 className="font-bold text-[#0c1c17]">Amna & Usman Siddiqui</h4>
                <p className="text-sm text-gray-500">First-time Property Buyers in Lahore</p>
              </div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="flex text-yellow-400 mb-4">
              {[...Array(5)].map((_, i) => (
                <svg key={i} xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <p className="text-gray-600 mb-4">"Faisal helped us sell our property in Bahria Town Islamabad for well above asking price in PKR. His marketing strategy on Pakistani platforms and negotiation skills are unmatched. The entire process was smooth and stress-free."</p>
            <div className="flex items-center">
              <div className="w-12 h-12 rounded-full overflow-hidden mr-4">
                <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80" alt="Client" className="w-full h-full object-cover" />
              </div>
              <div>
                <h4 className="font-bold text-[#0c1c17]">Tariq Mahmood</h4>
                <p className="text-sm text-gray-500">Property Seller in Islamabad</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FindAnAgent;