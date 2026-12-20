const mongoose = require('mongoose')

const timelineSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },

    detail: {
      type: String,
      required: true,
    },
  },
  {
    _id: false,
  }
)

const complaintSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },

    studentName: {
      type: String,
      required: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    category: {
      type: String,
      required: true,
    },

    description: {
      type: String,
      required: true,
    },

    status: {
      type: String,
      required: true,
    },

    currentLevel: {
      type: String,
      required: true,
    },

    resolvedBy: {
      type: String,
      default: null,
    },

    timeline: {
      type: [timelineSchema],
      default: [],
    },
  },
  {
    timestamps: true,
  }
)

module.exports = mongoose.model(
  'Complaint',
  complaintSchema
)