// Single source of truth for business details. Edit here, and every page updates.
//
// OWNER TO-DO: the fields marked "optional" stay hidden on the site until they're filled in.
//   - units[].price   e.g. '$95'   → shows "From $95/month" on that unit
//   - sms             e.g. 'sms:+17656769600' → adds "Text us" buttons (only if that number takes texts)
//   - reviewsUrl      a link to the Google reviews page → adds a "Reviews" link in Find us

export const site = {
  name: 'Mirror Visions Self Storage',
  url: 'https://mirrorvisions.com',
  phone: '765-676-9600',
  tel: 'tel:+17656769600',
  sms: '', // optional
  reviewsUrl: '', // optional
  street: '6135 IN-236',
  city: 'North Salem',
  region: 'IN',
  zip: '46165',
  electricPrice: '$15/month',
};

export const fullAddress = `${site.street}, ${site.city}, ${site.region} ${site.zip}`;
const q = encodeURIComponent(fullAddress);
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${q}`;
export const mapEmbedUrl = `https://www.google.com/maps?q=${q}&output=embed`;

export type Unit = {
  id: string;
  name: string;
  dim: string;
  sq: string;
  desc: string;
  fits: string[];
  price?: string; // optional, monthly, e.g. '$95'
};

export const units: Unit[] = [
  {
    id: 'compact',
    name: 'Compact',
    dim: "10' × 24'",
    sq: '240 sq ft',
    desc: 'A car, a small boat, or the overflow from a garage.',
    fits: ['Car or truck', 'Small boat', 'Motorcycles & ATVs', 'Garage overflow'],
    price: '',
  },
  {
    id: 'mid',
    name: 'Mid-size',
    dim: "14' × 45'",
    sq: '630 sq ft',
    desc: 'One RV or boat, with room left over for a workbench or extra gear.',
    fits: ['Class A/C RV', 'Boat on trailer', 'Travel trailer', 'Shareable'],
    price: '',
  },
  {
    id: 'oversized',
    name: 'Oversized',
    dim: "28' × 45'",
    sq: '1,260 sq ft',
    desc: 'A large RV, a boat and trailer together, or commercial equipment and inventory.',
    fits: ['Large RV + boat', 'Commercial equipment', 'Business inventory', 'Shareable'],
    price: '',
  },
];

// Answers may contain simple HTML links; they're stripped for the search-engine FAQ data.
export const faqs = [
  {
    q: 'Which size fits my RV or boat?',
    a: "Most single RVs and boats fit the 14' × 45' unit with room to spare. If you're storing a large RV, a boat with its trailer alongside something else, or commercial equipment, the 28' × 45' is the one. Cars and small boats fit the 10' × 24'. Not sure? Call with your vehicle's length and we'll tell you.",
  },
  { q: 'When can I get to my unit?', a: 'Any time. Gate access is 24 hours a day, every day of the year.' },
  { q: 'Do I need to bring my own lock?', a: 'No — a lock is included when you move in.' },
  { q: 'Is electricity available?', a: `Yes. Electrical access can be added to any unit for ${site.electricPrice}.` },
  {
    q: 'Can I share a unit with someone?',
    a: "Yes. The 14' × 45' and 28' × 45' units can be shared with a friend or family member so you split the cost.",
  },
  {
    q: 'How do I reserve a unit?',
    a: `Just call <a href="${site.tel}">${site.phone}</a> to check availability and get set up.`,
  },
];
