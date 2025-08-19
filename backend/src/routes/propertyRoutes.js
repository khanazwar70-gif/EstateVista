const express = require('express');
const {
  getProperties,
  getProperty,
  getFeaturedProperties,
  getPropertiesByType,
  getPropertiesByLocation,
  createProperty,
  updateProperty,
  deleteProperty
} = require('../controllers/propertyController');

const router = express.Router();

// Get all properties and create new property
router
  .route('/')
  .get(getProperties)
  .post(createProperty);

// Get featured properties
router.route('/featured').get(getFeaturedProperties);

// Get properties by type
router.route('/type/:type').get(getPropertiesByType);

// Get properties by location
router.route('/location/:locationId').get(getPropertiesByLocation);

// Get, update and delete single property
router
  .route('/:id')
  .get(getProperty)
  .put(updateProperty)
  .delete(deleteProperty);

module.exports = router;