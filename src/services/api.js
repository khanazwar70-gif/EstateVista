import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Property services
export const propertyService = {
  getAllProperties: () => api.get('/properties'),
  getPropertyById: (id) => api.get(`/properties/${id}`),
  getFeaturedProperties: () => api.get('/properties/featured'),
  getPropertiesByType: (type) => api.get(`/properties/type/${type}`),
  getPropertiesByLocation: (locationId) => api.get(`/properties/location/${locationId}`),
  createProperty: (propertyData) => api.post('/properties', propertyData),
  updateProperty: (id, propertyData) => api.put(`/properties/${id}`, propertyData),
  deleteProperty: (id) => api.delete(`/properties/${id}`)
};

// Location services
export const locationService = {
  getAllLocations: () => api.get('/locations'),
  getLocationById: (id) => api.get(`/locations/${id}`),
  getPopularLocations: () => api.get('/locations/popular'),
  createLocation: (locationData) => api.post('/locations', locationData),
  updateLocation: (id, locationData) => api.put(`/locations/${id}`, locationData),
  deleteLocation: (id) => api.delete(`/locations/${id}`)
};

// Property Type services
export const propertyTypeService = {
  getAllPropertyTypes: () => api.get('/property-types'),
  getPropertyTypeById: (id) => api.get(`/property-types/${id}`),
  createPropertyType: (propertyTypeData) => api.post('/property-types', propertyTypeData),
  updatePropertyType: (id, propertyTypeData) => api.put(`/property-types/${id}`, propertyTypeData),
  deletePropertyType: (id) => api.delete(`/property-types/${id}`)
};

export default api;