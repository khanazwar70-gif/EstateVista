const PropertyType = require('../models/PropertyType');

// @desc    Get all property types
// @route   GET /api/property-types
// @access  Public
exports.getPropertyTypes = async (req, res) => {
  try {
    const propertyTypes = await PropertyType.find();
    
    res.status(200).json({
      success: true,
      count: propertyTypes.length,
      data: propertyTypes
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Server Error'
    });
  }
};

// @desc    Get single property type
// @route   GET /api/property-types/:id
// @access  Public
exports.getPropertyType = async (req, res) => {
  try {
    const propertyType = await PropertyType.findById(req.params.id);
    
    if (!propertyType) {
      return res.status(404).json({
        success: false,
        error: 'Property type not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: propertyType
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Server Error'
    });
  }
};

// @desc    Create new property type
// @route   POST /api/property-types
// @access  Private (Admin)
exports.createPropertyType = async (req, res) => {
  try {
    const propertyType = await PropertyType.create(req.body);
    
    res.status(201).json({
      success: true,
      data: propertyType
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(val => val.message);
      
      return res.status(400).json({
        success: false,
        error: messages
      });
    } else {
      res.status(500).json({
        success: false,
        error: 'Server Error'
      });
    }
  }
};

// @desc    Update property type
// @route   PUT /api/property-types/:id
// @access  Private (Admin)
exports.updatePropertyType = async (req, res) => {
  try {
    const propertyType = await PropertyType.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    
    if (!propertyType) {
      return res.status(404).json({
        success: false,
        error: 'Property type not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: propertyType
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Server Error'
    });
  }
};

// @desc    Delete property type
// @route   DELETE /api/property-types/:id
// @access  Private (Admin)
exports.deletePropertyType = async (req, res) => {
  try {
    const propertyType = await PropertyType.findById(req.params.id);
    
    if (!propertyType) {
      return res.status(404).json({
        success: false,
        error: 'Property type not found'
      });
    }
    
    await propertyType.remove();
    
    res.status(200).json({
      success: true,
      data: {}
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Server Error'
    });
  }
};