import React from 'react';
import MapComponent from './MapComponent';
import FeaturedProperties from './FeaturedProperties';
import PropertyTypes from './PropertyTypes';
import PopularLocations from './PopularLocations';

function MainContent() {
  return (
    <div className="px-40 flex flex-1 justify-center py-5">
      <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
        <h2 className="text-[#0c1c17] text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5">Explore Pakistan</h2>
        <div className="p-4">
          <MapComponent />
        </div>
        <h2 className="text-[#0c1c17] text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5">Featured Properties</h2>
        <FeaturedProperties />
        <h2 className="text-[#0c1c17] text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5">Property Types</h2>
        <PropertyTypes />
        <h2 className="text-[#0c1c17] text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5">Popular Locations</h2>
        <PopularLocations />
      </div>
    </div>
  );
}

export default MainContent;