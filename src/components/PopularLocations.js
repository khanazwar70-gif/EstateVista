import React, { useState, useEffect } from 'react';
import { locationService } from '../services/api';

function PopularLocations() {
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPopularLocations = async () => {
      try {
        const response = await locationService.getPopularLocations();
        setLocations(response.data.data);
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch popular locations');
        setLoading(false);
        // Fallback to sample data if API fails
        setLocations([
          {
            _id: 1,
            name: 'Islamabad',
            city: 'Islamabad',
            country: 'Pakistan',
            image: '/isb.jpeg',
            description: 'The capital city with modern architecture and beautiful green spaces'
          },
          {
            _id: 2,
            name: 'Karachi',
            city: 'Karachi',
            country: 'Pakistan',
            image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDIe9Vj6cdle3bQVf-6Uvc1V_jaIYA5QHXsni9-mAkbnJ05ykbiRm2Azlz_5Wr-6yL7lclfAf_0ilxPndH3sgRIxlf7tS1Me_Tg6D4fF6i135EcTnWkC7yrSgZfxSrhQ4xC3U152KsC7IlDHuYUwMmrIE5zUWKvmmjSkrsp-B3CaMxr092-8KzrZQgU7S392p-EAFPH4xANCOK7PQiEo34-OfkPj4xvZIHjehvhU_bAjhahvBsrR0HbCiBDnuRhE7kn7eOtemwnNuI',
            description: 'Pakistan\'s largest city and economic hub with coastal properties'
          },
          {
            _id: 3,
            name: 'Lahore',
            city: 'Lahore',
            country: 'Pakistan',
            image: '/minar.jpeg',
            description: 'Cultural capital with historic architecture and modern housing societies'
          },
          {
            _id: 4,
            name: 'Peshawar',
            city: 'Peshawar',
            country: 'Pakistan',
            image: '/k.jpg',
            description: 'Historic city with traditional architecture and emerging property market'
          }
        ]);
      }
    };

    fetchPopularLocations();
  }, []);

  if (loading) {
    return <div className="p-4">Loading popular locations...</div>;
  }

  if (error) {
    console.error(error);
  }

  return (
    <div>
      <h2 className="text-[#0c1c17] text-2xl font-bold mb-4 px-4">Popular Pakistani Locations</h2>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(158px,1fr))] gap-3 p-4">
        {locations.map(location => (
          <div key={location._id} className="flex flex-col gap-3 pb-3">
            <div
              className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-xl"
              style={{ backgroundImage: `url("${location.image}")` }}
            ></div>
            <p className="text-[#0c1c17] text-base font-medium leading-normal">
              {location.name}, {location.city && location.country ? `${location.city}, ${location.country}` : ''}
            </p>
            <p className="text-[#46a080] text-sm font-normal leading-normal">{location.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PopularLocations;