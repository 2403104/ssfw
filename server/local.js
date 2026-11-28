// Local development entry point: `node server/local.js`
// (On Vercel, api/index.js exports this same app directly — no listen() there.)
require('dotenv').config();
const app = require('./app');

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
  console.log(`SS Fabrication Works API running on http://localhost:${PORT}`);
});
