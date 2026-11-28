const express = require('express');
const connectDB = require('../db');
const Project = require('../models/Project');
const cloudinary = require('../config/cloudinary');

const router = express.Router();

const MAX_MEDIA = 12;
const FORMAT_RE = /^[a-z0-9]{2,5}$/i;

// Files are uploaded by the browser directly to Cloudinary (see
// routes/uploads.js). The client then sends us what Cloudinary returned.
// We only trust an item if Cloudinary's response signature — an HMAC over
// public_id + version using our API secret — checks out, and we build the
// delivery URL ourselves rather than accepting one from the client.
function verifiedMedia(item) {
  if (!item || typeof item !== 'object') return null;
  const { publicId, signature, resourceType, format } = item;
  const version = String(item.version ?? '');

  if (typeof publicId !== 'string' || !publicId || publicId.length > 255) return null;
  if (typeof signature !== 'string' || !/^\d+$/.test(version)) return null;
  if (resourceType !== 'image' && resourceType !== 'video') return null;
  if (!cloudinary.utils.verify_api_response_signature(publicId, version, signature)) return null;

  const url =
    resourceType === 'image'
      ? // f_auto/q_auto: Cloudinary serves WebP/AVIF/JPEG per browser (also
        // makes iPhone HEIC uploads viewable everywhere).
        cloudinary.url(publicId, { resource_type: 'image', version, fetch_format: 'auto', quality: 'auto', secure: true })
      : cloudinary.url(publicId, {
          resource_type: 'video',
          version,
          format: FORMAT_RE.test(format) ? format : 'mp4',
          secure: true,
        });

  const width = Number(item.width);
  const height = Number(item.height);
  return {
    url,
    publicId,
    type: resourceType,
    width: Number.isFinite(width) ? width : undefined,
    height: Number.isFinite(height) ? height : undefined,
  };
}

// GET /api/projects  — list all approved work entries, newest first
router.get('/', async (req, res) => {
  try {
    await connectDB();
    const limit = Math.min(parseInt(req.query.limit, 10) || 100, 200);
    const projects = await Project.find({ status: 'approved' })
      .sort({ createdAt: -1 })
      .limit(limit)
      .lean();
    res.json({ ok: true, projects });
  } catch (err) {
    console.error(err);
    res.status(500).json({ ok: false, error: 'Could not load projects.' });
  }
});

// GET /api/projects/:id — single entry
router.get('/:id', async (req, res) => {
  try {
    await connectDB();
    const project = await Project.findById(req.params.id).lean();
    if (!project) return res.status(404).json({ ok: false, error: 'Not found.' });
    res.json({ ok: true, project });
  } catch (err) {
    res.status(400).json({ ok: false, error: 'Invalid id.' });
  }
});

// POST /api/projects — submit a new work entry (JSON)
// required: location, media: [{ publicId, version, signature, resourceType, format, width, height }]
// optional: title, description, submittedBy, contact
router.post('/', async (req, res) => {
  try {
    const { title, description, location, submittedBy, contact, media: rawMedia } = req.body || {};
    const str = (v) => (typeof v === 'string' ? v.trim() : '');

    if (!str(location)) {
      return res.status(400).json({ ok: false, error: 'Location is required.' });
    }
    if (!Array.isArray(rawMedia) || rawMedia.length === 0) {
      return res.status(400).json({ ok: false, error: 'At least one photo or video is required.' });
    }
    if (rawMedia.length > MAX_MEDIA) {
      return res.status(400).json({ ok: false, error: `At most ${MAX_MEDIA} files per job.` });
    }

    const media = rawMedia.map(verifiedMedia);
    if (media.some((m) => !m)) {
      return res.status(400).json({ ok: false, error: 'One or more uploads could not be verified.' });
    }

    await connectDB();
    const project = await Project.create({
      title: str(title) || 'Fabrication Work',
      description: str(description),
      location: str(location),
      submittedBy: str(submittedBy) || 'Site Team',
      contact: str(contact),
      media,
    });

    res.status(201).json({ ok: true, project });
  } catch (err) {
    console.error(err);
    res.status(500).json({ ok: false, error: 'Could not save the job.' });
  }
});

// DELETE /api/projects/:id — moderation, requires shared admin token
router.delete('/:id', async (req, res) => {
  try {
    const token = req.headers['x-admin-token'];
    if (!process.env.ADMIN_TOKEN || token !== process.env.ADMIN_TOKEN) {
      return res.status(401).json({ ok: false, error: 'Unauthorized.' });
    }
    await connectDB();
    const project = await Project.findByIdAndDelete(req.params.id);
    if (!project) return res.status(404).json({ ok: false, error: 'Not found.' });

    await Promise.all(
      project.media.map((m) =>
        cloudinary.uploader.destroy(m.publicId, {
          resource_type: m.type === 'video' ? 'video' : 'image',
        }).catch(() => {})
      )
    );

    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ ok: false, error: 'Delete failed.' });
  }
});

module.exports = router;
