// Optional: populate the database with a few sample entries so the
// projects board isn't empty on first deploy. Run with: npm run seed
require('dotenv').config();
const connectDB = require('./db');
const Project = require('./models/Project');

const SAMPLE_IMAGE =
  'https://res.cloudinary.com/demo/image/upload/w_1200,h_900,c_fill/sample.jpg';

const samples = [
  {
    title: 'Structural Steel Frame',
    description: 'Fabrication and site erection of a structural steel shed frame with roof trusses.',
    location: 'Verna Industrial Estate, Goa',
    submittedBy: 'S.S. Fabrication Works',
    media: [
      { url: SAMPLE_IMAGE, publicId: 'sample', type: 'image' },
      { url: SAMPLE_IMAGE, publicId: 'sample', type: 'image' },
      { url: SAMPLE_IMAGE, publicId: 'sample', type: 'image' },
    ],
  },
  {
    title: 'MS Gate & Grill Work',
    description: 'Custom mild-steel main gate with powder-coated finish and matching window grills.',
    location: 'Porvorim, Goa',
    submittedBy: 'S.S. Fabrication Works',
    media: [
      { url: SAMPLE_IMAGE, publicId: 'sample', type: 'image' },
      { url: SAMPLE_IMAGE, publicId: 'sample', type: 'image' },
    ],
  },
  {
    title: 'Spiral Staircase Installation',
    description: 'On-site welding and installation of a spiral staircase with steel handrails.',
    location: 'Mapusa, Goa',
    submittedBy: 'S.S. Fabrication Works',
    media: [{ url: SAMPLE_IMAGE, publicId: 'sample', type: 'image' }],
  },
];

(async () => {
  await connectDB();
  await Project.deleteMany({ submittedBy: 'S.S. Fabrication Works' });
  await Project.insertMany(samples);
  console.log(`Seeded ${samples.length} sample projects.`);
  process.exit(0);
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
