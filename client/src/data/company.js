// Edit this file to customize every piece of contact info, copy and
// service listed on the site. Nothing else in the codebase needs to change.

const RAW_PHONE = '+91 84738 43490'; // display format
const PHONE_DIAL = '+918473843490'; // digits only, used in tel:/wa.me links
const EMAIL = 'ramp0571@gmail.com';

export const company = {
  name: 'S.S. Fabrication Works',
  shortName: 'S.S.F.W.',
  tagline: 'Iron fabrication, windows, glass and finishing work — built on-site and on schedule.',
  subTagline:
    'Iron structures, aluminium & UPVC windows, toughened glass, ACP cladding, railings, false ceiling and civil work — every completed job logged with photos and the exact site.',
  founded: 2008,

  phoneDisplay: RAW_PHONE,
  phoneDial: PHONE_DIAL,
  whatsappUrl: `https://wa.me/${PHONE_DIAL.replace('+', '')}?text=${encodeURIComponent(
    'Hi S.S. Fabrication Works, I would like to enquire about a fabrication job.'
  )}`,
  email: EMAIL,
  mailtoUrl: `mailto:${EMAIL}?subject=${encodeURIComponent('Fabrication enquiry')}`,

  address: {
    line1: 'Makum Road, near UCO Bank, Tinsukia',
    line2: 'Tinsukia, Assam 786125, India',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=UCO+Bank+Makum+Road+Tinsukia+Assam+786125',
  },

  owner: {
    name: 'Ram Ekbal Patel',
    role: 'Founder',
    bio: 'Three decades on the shop floor before starting S.S. Fabrication Works — still on-site for every structural job.',
  },

  stats: [
    { label: 'Years in operation', value: new Date().getFullYear() - 2008, suffix: '+' },
    { label: 'Jobs completed', value: 640, suffix: '+' },
    { label: 'Sites served', value: 38, suffix: '' },
    { label: 'Avg. response time', value: 2, suffix: 'h' },
  ],

  services: [
    {
      title: 'Iron Structure Fabrication',
      copy: 'Fabrication and erection of iron structures, frames and industrial sheds.',
    },
    {
      title: 'Aluminium & UPVC Windows',
      copy: 'Custom aluminium and UPVC window fabrication and installation.',
    },
    {
      title: 'Toughened Glass Work',
      copy: 'Toughened glass panels, partitions and fittings cut and fitted to spec.',
    },
    {
      title: 'ACP Sheet Work',
      copy: 'ACP sheet cladding and paneling for facades and interiors.',
    },
    {
      title: 'Steel & Glass Railing',
      copy: 'Custom steel and glass railings, balustrades and staircase rails.',
    },
    {
      title: 'False Ceiling',
      copy: 'Gypsum and grid false ceiling design and installation.',
    },
    {
      title: 'Civil Work',
      copy: 'General civil and masonry work to support fabrication and finishing jobs.',
    },
  ],

  social: {
    instagram: '',
    facebook: '',
  },
};
