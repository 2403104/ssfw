const express = require('express');
const cloudinary = require('../config/cloudinary');

// Browsers upload photos/videos straight to Cloudinary instead of through
// this API: Vercel functions reject request bodies over ~4.5 MB, which rules
// out phone photos and any video clip. This route only hands out a
// short-lived signature (valid ~1 hour) so the upload lands in our account
// with our folder and settings — the API secret never leaves the server.

const router = express.Router();

const FOLDER = 'ss-fabrication-works';
// Applied by Cloudinary when the image is stored: cap at 1600px, compress.
const IMAGE_TRANSFORMATION = 'c_limit,h_1600,q_auto:good,w_1600';

// POST /api/uploads/sign  { resourceType: 'image' | 'video' }
router.post('/sign', (req, res) => {
  const { cloud_name, api_key, api_secret } = cloudinary.config();
  if (!cloud_name || !api_key || !api_secret) {
    return res.status(503).json({ ok: false, error: 'Cloudinary is not configured on the server.' });
  }

  const resourceType = req.body?.resourceType === 'video' ? 'video' : 'image';
  const params = {
    folder: FOLDER,
    timestamp: Math.round(Date.now() / 1000),
  };
  if (resourceType === 'image') params.transformation = IMAGE_TRANSFORMATION;

  const signature = cloudinary.utils.api_sign_request(params, api_secret);

  res.json({
    ok: true,
    uploadUrl: `https://api.cloudinary.com/v1_1/${cloud_name}/${resourceType}/upload`,
    apiKey: api_key,
    params: { ...params, signature },
  });
});

module.exports = router;
