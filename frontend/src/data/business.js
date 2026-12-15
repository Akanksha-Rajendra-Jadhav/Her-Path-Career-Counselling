export const BIZ_STEPS = [
  { t: 'Find an idea that fits your life', d: 'List your skills, your free hours each day and the money you can invest. Start with something you already do well, such as cooking, stitching, teaching or organising.' },
  { t: 'Test it before you invest', d: 'Sell to 5 to 10 people you know. Ask what they would pay and what they would change. Small tests cost little and teach a lot.' },
  { t: 'Make a simple plan', d: 'Write what you sell, to whom, at what price and your monthly costs. Work out how many sales you need to cover costs. This is your break-even point.' },
  { t: 'Register and get the right licences', d: 'Udyam registration is free and online. Food businesses need an FSSAI licence. Check local rules, and GST rules if you sell beyond the limits.' },
  { t: 'Arrange funding', d: 'Use savings first, then look at Mudra loans, Stand-Up India or a self-help group. Compare interest and repayment before you sign.' },
  { t: 'Sell, learn and grow', d: 'Use WhatsApp, Instagram and Google Business. Ask for reviews, track every rupee and reinvest early profits.' },
];

// budget: low (under 10,000), mid (10,000 to 50,000), high (above 50,000)  - rough estimates, varies by city and scale
// time: few (1 to 3 hrs a day), part (4 to 6 hrs), full (full day)
export const BIZ_IDEAS = [
  { id: 'tiffin', title: 'Home-cooked tiffin or meal service', budget: 'low', time: 'part', need: 'FSSAI registration', start: 'Begin with 10 to 15 regular customers from offices, hostels or neighbours. Add a weekly menu.', skill: 'Cooking' },
  { id: 'bakery', title: 'Home bakery and custom cakes', budget: 'mid', time: 'part', need: 'FSSAI registration', start: 'Take sample orders for friends, build an Instagram page, then add festival boxes and custom cakes.', skill: 'Baking' },
  { id: 'pickles', title: 'Pickles, masalas and packaged foods', budget: 'mid', time: 'part', need: 'FSSAI licence, labelling', start: 'Perfect 2 or 3 products, test with small batches, then sell on WhatsApp and local stores.', skill: 'Cooking' },
  { id: 'tailoring', title: 'Tailoring, alterations and boutique', budget: 'mid', time: 'part', need: 'Udyam registration (optional)', start: 'Start with alterations, add blouses and kurtis, then move to custom designs.', skill: 'Stitching' },
  { id: 'tuition', title: 'Home tuition or online classes', budget: 'low', time: 'few', need: 'None to start', start: 'Teach 3 to 5 students first. Collect results and testimonials, then add batches or online sessions.', skill: 'Teaching' },
  { id: 'crafts', title: 'Handmade jewellery, candles or gifts', budget: 'low', time: 'few', need: 'Udyam registration (optional)', start: 'Make a small range, photograph it well and sell via Instagram, WhatsApp and local exhibitions.', skill: 'Craft' },
  { id: 'reseller', title: 'Online reselling and e-commerce', budget: 'low', time: 'few', need: 'GST if required', start: 'Pick one product category, list on a marketplace and learn what sells before ordering stock.', skill: 'Sales' },
  { id: 'dm', title: 'Social media and marketing for local shops', budget: 'low', time: 'part', need: 'None to start', start: 'Offer a 1-month trial to 2 shops. Report results simply and convert them to monthly clients.', skill: 'Marketing' },
  { id: 'books', title: 'Bookkeeping and GST filing for small businesses', budget: 'low', time: 'part', need: 'Accounting knowledge', start: 'Learn Tally and GST, then serve 3 to 5 small shops. Referrals bring more.', skill: 'Accounts' },
  { id: 'daycare', title: 'Daycare or activity classes for children', budget: 'high', time: 'full', need: 'Local permissions, safety checks', start: 'Start with a small home batch. Safety, trust and hygiene matter most.', skill: 'Care' },
  { id: 'beauty', title: 'Mehendi, makeup and beauty services', budget: 'mid', time: 'part', need: 'Training certificate helps', start: 'Build a portfolio on social media. Weddings and festivals bring seasonal demand.', skill: 'Beauty' },
  { id: 'content', title: 'Content creation and online courses', budget: 'low', time: 'few', need: 'None to start', start: 'Pick a topic you know. Post consistently, build an audience, then add paid workshops.', skill: 'Teaching' },
];

export const BIZ_FUNDING = [
  { name: 'PM Mudra Yojana (PMMY)', url: 'https://www.mudra.org.in', points: ['Collateral-free loans for small businesses', 'Shishu: up to ₹50,000. Kishor: above ₹50,000 up to ₹5 lakh', 'Tarun: above ₹5 lakh up to ₹10 lakh. Tarun Plus: above ₹10 lakh up to ₹20 lakh', 'Apply through banks, NBFCs and microfinance institutions'] },
  { name: 'Stand-Up India', url: 'https://www.standupmitra.in', points: ['Bank loans of ₹10 lakh to ₹1 crore for women and SC/ST entrepreneurs', 'For new (greenfield) businesses in manufacturing, services or trading', 'Applied through the Stand-Up Mitra portal or a bank branch'] },
  { name: 'Udyam Registration', url: 'https://udyamregistration.gov.in', points: ['Free government registration for micro and small businesses', 'Helps you qualify for loans, subsidies and schemes'] },
  { name: 'Women Entrepreneurship Platform (WEP)', url: 'https://wep.gov.in', points: ['NITI Aayog portal with information, mentoring and support for women entrepreneurs'] },
  { name: 'Self-Help Groups (DAY-NRLM)', url: 'https://aajeevika.gov.in', points: ['Group savings, credit and training through local women’s groups', 'Especially strong in rural and semi-urban areas'] },
  { name: 'FSSAI food licence', url: 'https://foscos.fssai.gov.in', points: ['Required for most food businesses, from home kitchens to packaged foods'] },
];
