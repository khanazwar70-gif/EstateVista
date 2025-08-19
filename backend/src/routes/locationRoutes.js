const express = require('express');
const {
  getLocations,
  getLocation,
  getPopularLocations,
  createLocation,
  updateLocation,
  deleteLocation
} = require('../controllers/locationController');

const router = express.Router();

// Get all locations and create new location
router
  .route('/')
  .get(getLocations)
  .post(createLocation);

// Get popular locations
router.route('/popular').get(getPopularLocations);

// Get, update and delete single location
router
  .route('/:id')
  .get(getLocation)
  .put(updateLocation)
  .delete(deleteLocation);

module.exports = router;