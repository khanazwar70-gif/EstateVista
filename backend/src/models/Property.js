const mongoose = require('mongoose');

const PropertySchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please add a title'],
    trim: true,
    maxlength: [100, 'Title cannot be more than 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Please add a description']
  },
  address: {
    type: String,
    required: [true, 'Please add an address']
  },
  location: {
    type: mongoose.Schema.ObjectId,
    ref: 'Location',
    required: true
  },
  price: {
    type: Number,
    required: [true, 'Please add a price']
  },
  propertyType: {
    type: String,
    required: [true, 'Please add a property type'],
    enum: ['House', 'Apartment', 'Condo', 'Townhouse']
  },
  status: {
    type: String,
    required: [true, 'Please add a status'],
    enum: ['For Sale', 'For Rent', 'Sold', 'Rented']
  },
  bedrooms: {
    type: Number,
    required: [true, 'Please add number of bedrooms']
  },
  bathrooms: {
    type: Number,
    required: [true, 'Please add number of bathrooms']
  },
  area: {
    type: Number,
    required: [true, 'Please add area in square feet']
  },
  features: {
    type: [String],
    default: []
  },
  images: {
    type: [String],
    default: ['default-property.jpg']
  },
  isFeatured: {
    type: Boolean,
    default: false
  },
  agent: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  location_coordinates: {
    // GeoJSON Point
    type: {
      type: String,
      enum: ['Point']
    },
    coordinates: {
      type: [Number],
      index: '2dsphere'
    },
    formattedAddress: String,
    city: String,
    province: String,
    zipcode: String,
    country: String
  }
});

// Create property slug from the title
PropertySchema.pre('save', function(next) {
  this.slug = this.title.toLowerCase().replace(/ /g, '-').replace(/[^\w-]/g, '');
  next();
});

module.exports = mongoose.model('Property', PropertySchema);