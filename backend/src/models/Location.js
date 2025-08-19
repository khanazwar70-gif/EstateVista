const mongoose = require('mongoose');

const LocationSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add a location name'],
    trim: true,
    maxlength: [50, 'Name cannot be more than 50 characters']
  },
  description: {
    type: String,
    required: [true, 'Please add a description']
  },
  image: {
    type: String,
    default: 'default-location.jpg'
  },
  isPopular: {
    type: Boolean,
    default: false
  },
  coordinates: {
    // GeoJSON Point
    type: {
      type: String,
      enum: ['Point'],
      required: true
    },
    coordinates: {
      type: [Number],
      required: true,
      index: '2dsphere'
    }
  },
  city: {
    type: String,
    required: [true, 'Please add a city']
  },
  province: {
    type: String,
    required: [true, 'Please add a province']
  },
  country: {
    type: String,
    required: [true, 'Please add a country'],
    default: 'Pakistan'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Location', LocationSchema);