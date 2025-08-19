const express = require('express');
const {
  getPropertyTypes,
  getPropertyType,
  createPropertyType,
  updatePropertyType,
  deletePropertyType
} = require('../controllers/propertyTypeController');

const router = express.Router();

// Get all property types and create new property type
router
  .route('/')
  .get(getPropertyTypes)
  .post(createPropertyType);

// Get, update and delete single property type
router
  .route('/:id')
  .get(getPropertyType)
  .put(updatePropertyType)
  .delete(deletePropertyType);

module.exports = router;