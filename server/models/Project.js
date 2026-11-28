const mongoose = require('mongoose');

const MediaSchema = new mongoose.Schema(
  {
    url: { type: String, required: true },
    publicId: { type: String, required: true },
    type: { type: String, enum: ['image', 'video'], required: true },
    width: Number,
    height: Number,
  },
  { _id: false }
);

const ProjectSchema = new mongoose.Schema(
  {
    title: { type: String, trim: true, maxlength: 120, default: 'Fabrication Work' },
    description: { type: String, trim: true, maxlength: 1000, default: '' },
    location: { type: String, required: true, trim: true, maxlength: 160 },
    submittedBy: { type: String, trim: true, maxlength: 80, default: 'Site Team' },
    contact: { type: String, trim: true, maxlength: 80, default: '' },
    media: { type: [MediaSchema], validate: (v) => v.length > 0 },
    status: { type: String, enum: ['pending', 'approved'], default: 'approved' },
  },
  { timestamps: true }
);

ProjectSchema.index({ createdAt: -1 });

module.exports = mongoose.models.Project || mongoose.model('Project', ProjectSchema);
