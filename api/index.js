// Vercel Node runtime accepts a plain (req, res) handler — an Express
// app instance satisfies that signature directly, so no adapter is needed.
require('dotenv').config();
module.exports = require('../server/app');
