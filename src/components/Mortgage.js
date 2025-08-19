import React from 'react';

function Mortgage() {
  // Sample mortgage types
  const mortgageTypes = [
    {
      id: 1,
      title: 'Islamic Mortgage (Diminishing Musharakah)',
      description: 'A Shariah-compliant mortgage where the bank and customer jointly purchase the property, with the customer gradually buying the bank\'s share.',
      bestFor: 'Pakistani homebuyers seeking interest-free Islamic financing options compliant with Shariah principles.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      )
    },
    {
      id: 2,
      title: 'Fixed-Rate Mortgage',
      description: 'A conventional mortgage with an interest rate that remains the same for the entire term of the loan, typically offered by Pakistani banks.',
      bestFor: 'Pakistani homebuyers who plan to stay in their home for a long time and want predictable monthly payments in PKR.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
        </svg>
      )
    },
    {
      id: 3,
      title: 'Mera Pakistan Mera Ghar',
      description: 'A government-backed housing finance scheme in Pakistan offering subsidized mortgage rates for low and middle-income families.',
      bestFor: 'First-time Pakistani homebuyers with limited income seeking affordable housing finance options.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      )
    },
    {
      id: 4,
      title: 'Roshan Digital Account Housing Finance',
      description: 'A mortgage option for overseas Pakistanis to purchase property in Pakistan through their Roshan Digital Accounts.',
      bestFor: 'Non-resident Pakistanis looking to invest in property back home in Pakistan.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9" />
        </svg>
      )
    }
  ];

  return (
    <div className="flex flex-col">
      {/* Hero section with background image */}
      <div 
        className="relative flex flex-col items-center justify-center py-20 px-10 text-white"
        style={{
          backgroundImage: 'linear-gradient(rgba(12, 28, 23, 0.7), rgba(12, 28, 23, 0.7)), url(https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-1.2.1&auto=format&fit=crop&w=1500&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          minHeight: '400px'
        }}
      >
        <h1 className="text-4xl font-bold mb-4 text-center">Pakistan Mortgage Solutions</h1>
        <p className="text-xl mb-8 text-center max-w-2xl">Find the right mortgage option for your property purchase in Pakistan with our expert guidance and competitive rates.</p>
        
        {/* Mortgage calculator teaser */}
        <div className="w-full max-w-2xl bg-white rounded-xl overflow-hidden shadow-lg">
          <div className="bg-[#46a080] text-white px-6 py-4">
            <h3 className="text-xl font-bold">Pakistan Mortgage Calculator</h3>
            <p>Estimate your monthly payments in PKR and see how much property you can afford in Pakistan.</p>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-[#0c1c17] text-sm font-medium mb-2">Property Price</label>
                <div className="relative">
                  <span className="absolute left-3 top-3 text-gray-500">PKR</span>
                  <input type="text" className="w-full px-12 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#46a080]" placeholder="30,000,000" />
                </div>
              </div>
              <div>
                <label className="block text-[#0c1c17] text-sm font-medium mb-2">Down Payment</label>
                <div className="relative">
                  <span className="absolute left-3 top-3 text-gray-500">PKR</span>
                  <input type="text" className="w-full px-12 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#46a080]" placeholder="6,000,000" />
                </div>
              </div>
            </div>
            <button className="w-full py-3 bg-[#46a080] text-white rounded-lg font-medium hover:bg-[#3a8a6d] transition-colors">
              Calculate
            </button>
          </div>
        </div>
      </div>

      {/* Mortgage types section */}
      <div className="py-12 px-10">
        <h2 className="text-2xl font-bold text-[#0c1c17] mb-8 text-center">Explore Pakistani Mortgage Options</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {mortgageTypes.map(mortgage => (
            <div key={mortgage.id} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="text-[#46a080] mb-4">
                {mortgage.icon}
              </div>
              <h3 className="text-xl font-bold text-[#0c1c17] mb-2">{mortgage.title}</h3>
              <p className="text-gray-600 mb-4">{mortgage.description}</p>
              <div className="bg-[#e6f4ef] p-4 rounded-lg">
                <p className="text-[#0c1c17] font-medium">Best for: {mortgage.bestFor}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mortgage process section */}
      <div className="bg-[#e6f4ef] py-12 px-10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold text-[#0c1c17] mb-8 text-center">The Pakistani Mortgage Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="bg-white p-6 rounded-xl relative">
              <div className="absolute -top-4 -left-4 w-10 h-10 rounded-full bg-[#46a080] text-white flex items-center justify-center font-bold text-xl">1</div>
              <h3 className="text-xl font-bold text-[#0c1c17] mb-2 mt-2">Eligibility Check</h3>
              <p className="text-gray-600">Verify your eligibility with Pakistani banks and understand your budget before property hunting in DHA, Bahria Town, or other societies.</p>
            </div>
            <div className="bg-white p-6 rounded-xl relative">
              <div className="absolute -top-4 -left-4 w-10 h-10 rounded-full bg-[#46a080] text-white flex items-center justify-center font-bold text-xl">2</div>
              <h3 className="text-xl font-bold text-[#0c1c17] mb-2 mt-2">Documentation</h3>
              <p className="text-gray-600">Submit CNIC, income proof, property documents, and other required paperwork to your chosen Pakistani bank or financial institution.</p>
            </div>
            <div className="bg-white p-6 rounded-xl relative">
              <div className="absolute -top-4 -left-4 w-10 h-10 rounded-full bg-[#46a080] text-white flex items-center justify-center font-bold text-xl">3</div>
              <h3 className="text-xl font-bold text-[#0c1c17] mb-2 mt-2">Property Valuation</h3>
              <p className="text-gray-600">The bank conducts property valuation through approved valuers to determine the financing amount for your property in Pakistan.</p>
            </div>
            <div className="bg-white p-6 rounded-xl relative">
              <div className="absolute -top-4 -left-4 w-10 h-10 rounded-full bg-[#46a080] text-white flex items-center justify-center font-bold text-xl">4</div>
              <h3 className="text-xl font-bold text-[#0c1c17] mb-2 mt-2">Disbursement</h3>
              <p className="text-gray-600">Sign the agreement, complete mortgage registration at local registry office, and receive financing for your Pakistani property.</p>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ section */}
      <div className="py-12 px-10">
        <h2 className="text-2xl font-bold text-[#0c1c17] mb-8 text-center">Frequently Asked Questions About Pakistani Mortgages</h2>
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h3 className="text-xl font-bold text-[#0c1c17] mb-2">What factors affect mortgage rates in Pakistan?</h3>
            <p className="text-gray-600">In Pakistan, mortgage rates are influenced by SBP policy rate, KIBOR (Karachi Interbank Offered Rate), your credit history, property location (like DHA or Bahria Town), and the type of financing you choose.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h3 className="text-xl font-bold text-[#0c1c17] mb-2">How much down payment do I need in Pakistan?</h3>
            <p className="text-gray-600">Most Pakistani banks require a minimum down payment of 20-30% of the property value. Government schemes like Mera Pakistan Mera Ghar may offer more favorable terms with down payments as low as 10% for certain categories.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h3 className="text-xl font-bold text-[#0c1c17] mb-2">What documents are required for Islamic mortgage in Pakistan?</h3>
            <p className="text-gray-600">For Islamic financing in Pakistan, you typically need your CNIC, proof of income (salary slips or business financials), bank statements, property documents, tax returns (FBR), and sometimes a clean CIB (Credit Information Bureau) report.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h3 className="text-xl font-bold text-[#0c1c17] mb-2">What additional costs are involved in Pakistani property financing?</h3>
            <p className="text-gray-600">Additional costs include processing fees (1-2%), property valuation charges, legal documentation fees, mortgage registration fee at the local registry office, stamp duty, and property transfer taxes which vary by city and province in Pakistan.</p>
          </div>
        </div>
      </div>

      {/* Call to action */}
      <div className="bg-[#e6f4ef] py-12 px-10 text-center">
        <h2 className="text-2xl font-bold text-[#0c1c17] mb-4">Ready to Finance Your Pakistani Property?</h2>
        <p className="text-gray-600 mb-8 max-w-2xl mx-auto">Speak with one of our mortgage specialists in Karachi, Lahore, or Islamabad to explore your options for property financing in Pakistan.</p>
        <div className="flex flex-wrap gap-4 justify-center">
          <button className="px-8 py-3 bg-[#46a080] text-white rounded-lg font-medium hover:bg-[#3a8a6d] transition-colors">
            Apply for Pakistani Financing
          </button>
          <button className="px-8 py-3 bg-white text-[#0c1c17] rounded-lg font-medium hover:bg-[#f0f0f0] transition-colors">
            Schedule a Consultation in Pakistan
          </button>
        </div>
      </div>
    </div>
  );
}

export default Mortgage;