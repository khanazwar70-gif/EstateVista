import React from 'react';

function Rent() {
  // Sample rental property data
  const rentalProperties = [
    {
      id: 1,
      title: 'Modern F-8 Apartment',
      address: '123 F-8 Markaz, Islamabad',
      price: 'PKR 180,000/month',
      bedrooms: 2,
      bathrooms: 1,
      sqft: 950,
      image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-1.2.1&auto=format&fit=crop&w=1500&q=80'
    },
    {
      id: 2,
      title: 'Spacious DHA Phase 5 Home',
      address: '456 K Block, DHA Phase 5, Lahore',
      price: 'PKR 250,000/month',
      bedrooms: 4,
      bathrooms: 2.5,
      sqft: 2200,
      image: 'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?ixlib=rb-1.2.1&auto=format&fit=crop&w=1500&q=80'
    },
    {
      id: 3,
      title: 'Cozy Gulshan Studio',
      address: '789 Gulshan-e-Iqbal, Block 13, Karachi',
      price: 'PKR 120,000/month',
      bedrooms: 1,
      bathrooms: 1,
      sqft: 650,
      image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-1.2.1&auto=format&fit=crop&w=1500&q=80'
    },
    {
      id: 4,
      title: 'Luxury Clifton Apartment',
      address: '321 Clifton Block 7, Karachi',
      price: 'PKR 320,000/month',
      bedrooms: 3,
      bathrooms: 2,
      sqft: 1800,
      image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-1.2.1&auto=format&fit=crop&w=1500&q=80'
    },
    {
      id: 5,
      title: 'Charming Bahria Town Villa',
      address: '567 Phase 4, Bahria Town, Rawalpindi',
      price: 'PKR 165,000/month',
      bedrooms: 2,
      bathrooms: 1,
      sqft: 1100,
      image: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?ixlib=rb-1.2.1&auto=format&fit=crop&w=1500&q=80'
    },
    {
      id: 6,
      title: 'Luxury E-7 Penthouse',
      address: '890 E-7, Islamabad',
      price: 'PKR 450,000/month',
      bedrooms: 3,
      bathrooms: 3,
      sqft: 2400,
      image: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?ixlib=rb-1.2.1&auto=format&fit=crop&w=1500&q=80'
    }
  ];

  return (
    <div className="flex flex-col">
      {/* Hero section with background image */}
      <div 
        className="relative flex flex-col items-center justify-center py-20 px-10 text-white"
        style={{
          backgroundImage: 'linear-gradient(rgba(12, 28, 23, 0.7), rgba(12, 28, 23, 0.7)), url(https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-1.2.1&auto=format&fit=crop&w=1500&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          minHeight: '400px'
        }}
      >
        <h1 className="text-4xl font-bold mb-4 text-center">Find Your Perfect Rental in Pakistan</h1>
        <p className="text-xl mb-8 text-center max-w-2xl">Discover a wide range of rental properties in Islamabad, Lahore, Karachi and other major cities across Pakistan.</p>
        
        {/* Search bar */}
        <div className="w-full max-w-2xl">
          <div className="flex w-full rounded-xl overflow-hidden bg-white">
            <input
              type="text"
              placeholder="Search by city, society, or monthly rent in Pakistan"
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
        <h2 className="text-2xl font-bold text-[#0c1c17] mb-8">Featured Rental Properties in Pakistan</h2>
        
        {/* Filters */}
        <div className="flex flex-wrap gap-4 mb-8">
          <button className="px-4 py-2 bg-[#e6f4ef] text-[#46a080] rounded-lg font-medium">All Rentals</button>
          <button className="px-4 py-2 bg-white border border-gray-200 text-[#0c1c17] rounded-lg font-medium">Apartments</button>
          <button className="px-4 py-2 bg-white border border-gray-200 text-[#0c1c17] rounded-lg font-medium">Houses</button>
          <button className="px-4 py-2 bg-white border border-gray-200 text-[#0c1c17] rounded-lg font-medium">Portions</button>
          <button className="px-4 py-2 bg-white border border-gray-200 text-[#0c1c17] rounded-lg font-medium">Farmhouses</button>
        </div>
        
        {/* Property grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rentalProperties.map(property => (
            <div key={property.id} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <div className="aspect-w-16 aspect-h-9 relative h-48">
                <img 
                  src={property.image} 
                  alt={property.title}
                  className="w-full h-full object-cover" 
                />
                <div className="absolute top-4 right-4 bg-[#46a080] text-white px-3 py-1 rounded-lg font-bold">
                  {property.price}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-[#0c1c17] mb-2">{property.title}</h3>
                <p className="text-gray-600 mb-4">{property.address}</p>
                <div className="flex justify-between text-[#0c1c17] mb-4">
                  <div className="flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-[#46a080]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                    </svg>
                    <span>{property.bedrooms} beds</span>
                  </div>
                  <div className="flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-[#46a080]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span>{property.bathrooms} baths</span>
                  </div>
                  <div className="flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-[#46a080]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5v-4m0 4h-4m4 0l-5-5" />
                    </svg>
                    <span>{property.sqft} sqft</span>
                  </div>
                </div>
                <button className="w-full py-3 bg-[#e6f4ef] text-[#46a080] rounded-lg font-medium hover:bg-[#d1ebe2] transition-colors">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Renting guide section */}
      <div className="bg-[#e6f4ef] py-12 px-10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold text-[#0c1c17] mb-8 text-center">Pakistan Renting Guide</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl">
              <div className="text-[#46a080] mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#0c1c17] mb-2">Determine Your Budget</h3>
              <p className="text-gray-600">Calculate how much rent you can afford in PKR, including utilities, maintenance, and security deposit, to find properties within your budget in Pakistani cities.</p>
            </div>
            <div className="bg-white p-6 rounded-xl">
              <div className="text-[#46a080] mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#0c1c17] mb-2">Visit Housing Societies</h3>
              <p className="text-gray-600">Schedule viewings in popular housing societies like DHA, Bahria Town, Gulberg, and PECHS to see properties in person and discuss terms with landlords or property managers.</p>
            </div>
            <div className="bg-white p-6 rounded-xl">
              <div className="text-[#46a080] mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#0c1c17] mb-2">Sign Rental Agreement</h3>
              <p className="text-gray-600">Complete the rental agreement, pay security deposit (typically 2-3 months rent in Pakistan), and register with local authorities if required to secure your new rental property.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tenant resources section */}
      <div className="py-12 px-10">
        <h2 className="text-2xl font-bold text-[#0c1c17] mb-8 text-center">Pakistan Tenant Resources</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h3 className="text-xl font-bold text-[#0c1c17] mb-4">Tenant Rights in Pakistan</h3>
            <p className="text-gray-600 mb-4">Learn about your rights as a tenant in Pakistan, including rent control laws, maintenance responsibilities, and legal protection under the Rent Restriction Ordinance.</p>
            <button className="px-6 py-2 bg-[#e6f4ef] text-[#46a080] rounded-lg font-medium hover:bg-[#d1ebe2] transition-colors">
              Learn More
            </button>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h3 className="text-xl font-bold text-[#0c1c17] mb-4">Property Insurance</h3>
            <p className="text-gray-600 mb-4">Understand the importance of property insurance in Pakistan and how it can protect your belongings against theft, fire, and natural disasters.</p>
            <button className="px-6 py-2 bg-[#e6f4ef] text-[#46a080] rounded-lg font-medium hover:bg-[#d1ebe2] transition-colors">
              Get a Quote
            </button>
          </div>
        </div>
      </div>

      {/* Call to action */}
      <div className="py-12 px-10 text-center">
        <h2 className="text-2xl font-bold text-[#0c1c17] mb-4">Ready to Find Your Next Rental in Pakistan?</h2>
        <p className="text-gray-600 mb-8 max-w-2xl mx-auto">Our rental specialists in Islamabad, Lahore, Karachi, and other major cities can help you find the perfect property and guide you through the rental process in Pakistan.</p>
        <button className="px-8 py-3 bg-[#46a080] text-white rounded-lg font-medium hover:bg-[#3a8a6d] transition-colors">
          Contact a Pakistan Rental Specialist
        </button>
      </div>
    </div>
  );
}

export default Rent;