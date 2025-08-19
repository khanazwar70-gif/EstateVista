import React, { useState, useEffect } from 'react';
import { propertyService } from '../services/api';

function FeaturedProperties() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchFeaturedProperties = async () => {
      try {
        const response = await propertyService.getFeaturedProperties();
        setProperties(response.data.data);
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch featured properties');
        setLoading(false);
        // Fallback to sample data if API fails
        setProperties([
          {
            _id: 1,
            title: 'Charming Family Home in Islamabad',
            bedrooms: 3,
            bathrooms: 2,
            area: 1800,
            images: ['https://lh3.googleusercontent.com/aida-public/AB6AXuBZohix1XNwOUrfc3--d4Au1lKUj2Axp3b9IBfqpSbB_W5KWvad8G_J4hQX3zMLoBTmzQMMDeYUsZE_7s6W5v719kELZ-WV_WqLHl9OKVd-nByn9beEKH5NkkV04qdLShr_HoniH41tN6qeYQuq7Wlqs9SekXqtMZkCBiaHAK4ZktKuG15G8pViS96onFulPaB3zwUe1i4ph8ESxOeABJK2vr2Gng906-ZXBY4RRTx-B2eB2ZVdEOr1hpapbaxgIOKWQ2U87DuESxY']
          },
          {
            _id: 2,
            title: 'Modern Apartment in Karachi',
            bedrooms: 1,
            bathrooms: 1,
            area: 800,
            images: ['https://lh3.googleusercontent.com/aida-public/AB6AXuAj-0ylGBocVmiaW-Cm0SQiy01Eh-_U0CQHzZjObV_NO6xkV-EyiDpugd1UmCXKOkaMZhIs9YiGFgYnyrHAaY3IbNvOOmcWxKE0N6SWpvgkRGx2I6-un0vmlzOqcf1YomKqeIfPWpDNkdvFRMdLvY_MPMdLr_EsAAqPNtwSVW8kBu7Pl3Qs2bcLs4Keo1sJ0K6nNx2y80_Ts6ViPc_IY0TEsp4GappGPMgP0NVVpxOWa1dd6uzcvo_tnuiu4emNXfolxaOrrhJufrc']
          },
          {
            _id: 3,
            title: 'Luxury Condo with Ocean Views in Gwadar',
            bedrooms: 2,
            bathrooms: 2,
            area: 1200,
            images: ['https://lh3.googleusercontent.com/aida-public/AB6AXuCG_gZiA4TyAx43QoLh5rUo6vM2Jv0sBd_XwVzLKQpsI9ukW4M2WIptNbB-nAwKcavv8u7Vr4L2QlCTABIrTBPwkBzg4kpQ9Jl-C6Y_5sofsm81MBLCZMZ-hfENicquWqD5qhh6dpQYFq6T2g2YfOF76llAK1hcWxx0w-g-4FUqxOu3syksTr46Z6KicM522jvMft0J4tOqlkMJeBCJqstKIFhcWZSoS0QgiOwa7JzbyKB7zkYOQUBWC-MRixHx31e29DxroroWbDU']
          },
          {
            _id: 4,
            title: 'Spacious Townhouse in Lahore',
            bedrooms: 4,
            bathrooms: 3,
            area: 2500,
            images: ['https://lh3.googleusercontent.com/aida-public/AB6AXuAexSQm5dsVXmSHNV5wDpVdKxPpkcuTILn_cHmKR0fMtDJVV2wNaGrS2fUj61oUry0D6-CUpNaWT9u9J6ZWSY9YB906H4G15_N5W3pk_ICM4qoQhCagm4iGPAZLTjXeUfG2z-L0ntwS9HgAjkuOoNNRl0Z6M_s5oBk90v1szYeanoVm9L-hCSzWPEqL5qNEJRFO1eWRbFkzaZxzFhyhZhxJZu6vPw8yz1b0P2lYoUd6XEQ1J-7eGA5n7fKYONHRMg9-4c0n8vAGqOM']
          }
        ]);
      }
    };

    fetchFeaturedProperties();
  }, []);

  if (loading) {
    return <div className="p-4">Loading featured properties...</div>;
  }

  if (error) {
    console.error(error);
  }

  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(158px,1fr))] gap-3 p-4">
      {properties.map(property => (
        <div key={property._id} className="flex flex-col gap-3 pb-3">
          <div
            className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-xl"
            style={{ backgroundImage: `url("${property.images && property.images.length > 0 ? property.images[0] : ''}")`}}
          ></div>
          <div>
            <p className="text-[#0c1c17] text-base font-medium leading-normal">{property.title}</p>
            <p className="text-[#46a080] text-sm font-normal leading-normal">
              {property.bedrooms} beds · {property.bathrooms} baths · {property.area} sq ft
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default FeaturedProperties;