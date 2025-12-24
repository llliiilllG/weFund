const fallbackCampaigns = [
  {
    _id: 'fallback-1',
    title: 'Kathmandu Valley Flood Relief',
    description:
      'Deliver emergency food, medical kits, and temporary shelters to families affected by flooding across the Kathmandu Valley.',
    goalAmount: 25000,
    imageUrl: 'https://images.unsplash.com/photo-1509099836639-18ba1795216d',
    location: 'Kathmandu, Nepal',
    category: 'Emergency',
    stats: { totalRaised: 12000, userTotal: 8000, platformTotal: 4000, donorCount: 420 },
    detailPoints: [
      'Partnering with the Nepal Red Cross Society and 14 ward committees.',
      'Funds provide ready-to-eat meals, hygiene kits, blankets, and temporary tarps.',
      'Mobile volunteers capture beneficiary data for transparent reporting.'
    ]
  },
  {
    _id: 'fallback-2',
    title: 'Rebuild Dolakha Classrooms',
    description: 'Construct resilient classrooms and supply Dolakha students with digital learning kits.',
    goalAmount: 32000,
    imageUrl: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b',
    location: 'Dolakha, Nepal',
    category: 'Education',
    stats: { totalRaised: 21000, userTotal: 16000, platformTotal: 5000, donorCount: 310 },
    detailPoints: [
      'School Management Committees co-invest with labor and local materials.',
      'Each classroom includes solar-powered tablets and a low-bandwidth LMS.',
      'Monthly progress is audited by the Dolakha Education Office.'
    ]
  },
  {
    _id: 'fallback-3',
    title: 'Maternal Health Kits for Karnali',
    description: 'Equip community clinics in Karnali Province with maternal health kits and train local midwives.',
    goalAmount: 18000,
    imageUrl: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c',
    location: 'Karnali Province, Nepal',
    category: 'Health',
    stats: { totalRaised: 9000, userTotal: 7000, platformTotal: 2000, donorCount: 190 },
    detailPoints: [
      '50 midwives receive refresher training and emergency obstetric supplies.',
      'Kits include neonatal warmers, sterile blades, and nutrition supplements.',
      'Community radio broadcasts maternal health tips weekly.'
    ]
  },
  {
    _id: 'fallback-4',
    title: 'Solar Lights for Himalayan Villages',
    description: 'Provide solar lanterns and micro-grids to remote Himalayan households without electricity.',
    goalAmount: 27000,
    imageUrl: 'https://images.unsplash.com/photo-1472147370925-163e37c27d10',
    location: 'Mustang, Nepal',
    category: 'Energy',
    stats: { totalRaised: 13500, userTotal: 10000, platformTotal: 3500, donorCount: 260 },
    detailPoints: [
      'Community-owned micro-grids reduce kerosene dependence by 85%.',
      'Women entrepreneurs maintain and lease lanterns, earning stable income.',
      'Data loggers track power uptime for maintenance planning.'
    ]
  },
  {
    _id: 'fallback-5',
    title: 'Girls Code Nepal Scholarships',
    description: 'Sponsor 100 girls for a year-long STEM and coding mentorship program in Kathmandu.',
    goalAmount: 30000,
    imageUrl: 'https://images.unsplash.com/photo-1498079022511-d15614cb1c02',
    location: 'Kathmandu, Nepal',
    category: 'Education',
    stats: { totalRaised: 22000, userTotal: 17000, platformTotal: 5000, donorCount: 360 },
    detailPoints: [
      'Scholarship covers devices, internet stipends, and mentor honorariums.',
      'Graduates contribute to civic-tech projects showcased at weFund Demo Day.',
      'Program includes parental engagement to sustain girls in STEM tracks.'
    ]
  },
  {
    _id: 'fallback-6',
    title: 'Community Safe Water Tap Project',
    description: 'Install gravity-fed tap stands supplying clean drinking water to rural wards outside Pokhara.',
    goalAmount: 22000,
    imageUrl: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e',
    location: 'Pokhara, Nepal',
    category: 'Water',
    stats: { totalRaised: 14000, userTotal: 10000, platformTotal: 4000, donorCount: 240 },
    detailPoints: [
      'Local Water User Committees co-own the infrastructure for upkeep.',
      'Each tap stand includes community notice boards promoting hygiene.',
      'Engineers Without Borders volunteers provide design validation.'
    ]
  },
  {
    _id: 'fallback-7',
    title: 'Birgunj Mobile Health Camp',
    description: 'Week-long pop-up clinics providing vaccines, screenings, and telemedicine follow-ups in Birgunj.',
    goalAmount: 15000,
    imageUrl: 'https://images.unsplash.com/photo-1460672985063-6764ac8b9c74',
    location: 'Birgunj, Nepal',
    category: 'Health',
    stats: { totalRaised: 7000, userTotal: 5000, platformTotal: 2000, donorCount: 155 },
    detailPoints: [
      'Telehealth kiosks connect patients with specialists at Teaching Hospital.',
      'Local nurses are certified in digital record keeping and referral flows.',
      'Pharmaceutical partners provide subsidized essential medicines.'
    ]
  },
  {
    _id: 'fallback-8',
    title: 'Langtang Eco-Tourism Coop',
    description: 'Provide gear and safety training to mountain guides championing low-impact trekking in Langtang.',
    goalAmount: 28000,
    imageUrl: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e',
    location: 'Langtang, Nepal',
    category: 'Environment',
    stats: { totalRaised: 11000, userTotal: 8500, platformTotal: 2500, donorCount: 205 },
    detailPoints: [
      '60 guides receive avalanche and first-aid certification.',
      'Eco-coop invests profits into tree nurseries along the trail corridor.',
      'Tourist pledges offset carbon via community-managed forests.'
    ]
  },
  {
    _id: 'fallback-9',
    title: 'Digital Classrooms for Chitwan',
    description: 'Equip rural Chitwan classrooms with tablets, projectors, and blended learning curriculum.',
    goalAmount: 26000,
    imageUrl: 'https://images.unsplash.com/photo-1509062522246-3755977927d7',
    location: 'Chitwan, Nepal',
    category: 'Education',
    stats: { totalRaised: 15000, userTotal: 12000, platformTotal: 3000, donorCount: 275 },
    detailPoints: [
      'Teachers receive coaching on inclusive tech pedagogy.',
      'Devices use offline-first content curated to the Nepali curriculum.',
      'Student councils co-design digital citizenship policies.'
    ]
  },
  {
    _id: 'fallback-10',
    title: 'Sustainable Agriculture Fund',
    description: 'Provide drip irrigation and organic certification for Terai farmer cooperatives.',
    goalAmount: 35000,
    imageUrl: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35',
    location: 'Terai, Nepal',
    category: 'Agriculture',
    stats: { totalRaised: 19000, userTotal: 15000, platformTotal: 4000, donorCount: 300 },
    detailPoints: [
      'Drip systems cut water use by 40% across 120 hectares.',
      'Farmers receive organic certification support and market linkages.',
      'Youth agro-entrepreneurs pilot climate-smart seed varieties.'
    ]
  },
  {
    _id: 'fallback-11',
    title: 'Community Radio Resilience',
    description: 'Upgrade transmitter towers so disaster alerts reach every household in Province 2.',
    goalAmount: 12000,
    imageUrl: 'https://images.unsplash.com/photo-1470229538611-16ba8c7ffbd7',
    location: 'Janakpur, Nepal',
    category: 'Community',
    stats: { totalRaised: 6000, userTotal: 4200, platformTotal: 1800, donorCount: 140 },
    detailPoints: [
      'Solar backups keep broadcasts live during monsoon outages.',
      'Programs feature local languages and disability-inclusive alerts.',
      'Community reporters receive stipends to gather hyperlocal updates.'
    ]
  },
  {
    _id: 'fallback-12',
    title: 'Heritage Restoration Fund',
    description: 'Restore artisan workshops and temples in Bhaktapur impacted by earthquakes.',
    goalAmount: 40000,
    imageUrl: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e',
    location: 'Bhaktapur, Nepal',
    category: 'Culture',
    stats: { totalRaised: 17000, userTotal: 12000, platformTotal: 5000, donorCount: 210 },
    detailPoints: [
      'Artisans document traditional woodwork patterns for a digital archive.',
      'Tourism cooperatives reinvest ticket sales into upkeep.',
      'Cultural heritage students receive paid apprenticeships.'
    ]
  },
  {
    _id: 'fallback-13',
    title: 'Women’s Cooperative Microlending',
    description: 'Provide seed capital and export training to Lalitpur’s women-led cooperatives.',
    goalAmount: 24000,
    imageUrl: 'https://images.unsplash.com/photo-1509099836639-18ba1795216d',
    location: 'Lalitpur, Nepal',
    category: 'Community',
    stats: { totalRaised: 13000, userTotal: 10000, platformTotal: 3000, donorCount: 185 },
    detailPoints: [
      'Microloans average $250 with 98% repayment rate.',
      'Co-ops sell textiles abroad through fair-trade partners.',
      'Entrepreneur circles offer peer mentoring and bookkeeping support.'
    ]
  },
  {
    _id: 'fallback-14',
    title: 'Inclusive Sports for Youth',
    description: 'Create adaptive sports leagues and provide gear for differently-abled youth in Pokhara.',
    goalAmount: 14000,
    imageUrl: 'https://images.unsplash.com/photo-1517649763962-0c623066013b',
    location: 'Pokhara, Nepal',
    category: 'Sports',
    stats: { totalRaised: 6500, userTotal: 5000, platformTotal: 1500, donorCount: 120 },
    detailPoints: [
      'Coaches train in inclusive facilitation and safeguarding.',
      'Events pair sports with mental-health sessions for families.',
      'Equipment library loans adaptive gear to rural teams.'
    ]
  },
  {
    _id: 'fallback-15',
    title: 'Climate-Smart Seed Bank',
    description: 'Develop community-led seed banks preserving native grains resilient to climate change.',
    goalAmount: 21000,
    imageUrl: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314',
    location: 'Sindhupalchok, Nepal',
    category: 'Environment',
    stats: { totalRaised: 9000, userTotal: 6500, platformTotal: 2500, donorCount: 170 },
    detailPoints: [
      'Seed banks catalog indigenous rice and millet varieties.',
      'Women agronomists lead climate adaptation workshops.',
      'Data-sharing with ICIMOD informs regional resilience planning.'
    ]
  },
  {
    _id: 'fallback-16',
    title: 'Safe Migration Resource Center',
    description: 'Offer legal aid and financial literacy to migrant workers returning to Janakpur.',
    goalAmount: 19000,
    imageUrl: 'https://images.unsplash.com/photo-1509099836639-18ba1795216d',
    location: 'Janakpur, Nepal',
    category: 'Community',
    stats: { totalRaised: 8000, userTotal: 5500, platformTotal: 2500, donorCount: 160 },
    detailPoints: [
      'Returnees receive counseling, job placement, and remittance coaching.',
      'Legal desks document exploitative recruiter cases for policy change.',
      'Community savings groups help families buffer against shocks.'
    ]
  },
  {
    _id: 'fallback-17',
    title: 'Mobile Library for Rural Schools',
    description: 'Deploy literacy vans delivering Nepali and English books to Ilam’s hill schools.',
    goalAmount: 16000,
    imageUrl: 'https://images.unsplash.com/photo-1519681393784-d120267933ba',
    location: 'Ilam, Nepal',
    category: 'Education',
    stats: { totalRaised: 7200, userTotal: 5200, platformTotal: 2000, donorCount: 150 },
    detailPoints: [
      'Book clubs pair students with diaspora volunteer readers via radio.',
      'Librarians collect reading-level data to tailor future collections.',
      'Parents volunteer as community reading ambassadors.'
    ]
  },
  {
    _id: 'fallback-18',
    title: 'Wildlife Corridor Protection',
    description: 'Fund rangers safeguarding endangered species corridors around Bardia National Park.',
    goalAmount: 33000,
    imageUrl: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e',
    location: 'Bardia, Nepal',
    category: 'Environment',
    stats: { totalRaised: 16000, userTotal: 12000, platformTotal: 4000, donorCount: 230 },
    detailPoints: [
      'Community rangers install camera traps and track wildlife movement.',
      'Livelihood grants support households adopting predator-safe corrals.',
      'Conservation clubs in schools champion anti-poaching campaigns.'
    ]
  },
  {
    _id: 'fallback-19',
    title: 'Accessible Housing Retrofit',
    description: 'Retrofit Lalitpur homes with ramps, railings, and fall-prevention upgrades for seniors.',
    goalAmount: 23000,
    imageUrl: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e',
    location: 'Lalitpur, Nepal',
    category: 'Housing',
    stats: { totalRaised: 9500, userTotal: 7000, platformTotal: 2500, donorCount: 145 },
    detailPoints: [
      'Occupational therapists perform home assessments with families.',
      'Local masons are trained in universal design principles.',
      'Monitoring visits check safety outcomes every quarter.'
    ]
  },
  {
    _id: 'fallback-20',
    title: 'Karnali Maternal Helpline',
    description: '24/7 nurse hotline offering maternal guidance to mothers across Karnali Province.',
    goalAmount: 18000,
    imageUrl: 'https://images.unsplash.com/photo-1519494080410-f9aa76cb4283',
    location: 'Surkhet, Nepal',
    category: 'Health',
    stats: { totalRaised: 8200, userTotal: 6000, platformTotal: 2200, donorCount: 175 },
    detailPoints: [
      'Hotline integrates with ambulatory services for rapid referrals.',
      'Voice assistants translate advice into local dialects.',
      'Data dashboards highlight maternal risk hotspots.'
    ]
  },
  {
    _id: 'fallback-21',
    title: 'Solar Farmers Cooperative',
    description: 'Install solar-powered cold storage for vegetable growers in Dhading.',
    goalAmount: 26000,
    imageUrl: 'https://images.unsplash.com/photo-1469474539079-2f3747d89c62',
    location: 'Dhading, Nepal',
    category: 'Agriculture',
    stats: { totalRaised: 12500, userTotal: 9000, platformTotal: 3500, donorCount: 210 },
    detailPoints: [
      'Cold storage cuts post-harvest loss by 45% and stabilizes prices.',
      'Farmers pay into a maintenance fund via mobile money.',
      'Agricultural extension teams teach regenerative soil practices.'
    ]
  },
  {
    _id: 'fallback-22',
    title: 'STEM Labs for Lalitpur Girls',
    description: 'Equip Lalitpur community schools with maker labs championing girls in STEM.',
    goalAmount: 28000,
    imageUrl: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1',
    location: 'Lalitpur, Nepal',
    category: 'Education',
    stats: { totalRaised: 13300, userTotal: 9500, platformTotal: 3800, donorCount: 260 },
    detailPoints: [
      'Labs include 3D printers, low-cost robotics, and design thinking kits.',
      'Alumni mentors from engineering colleges lead weekend workshops.',
      'Parents join showcase nights celebrating girls’ innovations.'
    ]
  },
  {
    _id: 'fallback-23',
    title: 'Kathmandu Air Quality Monitors',
    description: 'Deploy citizen-led sensors across Kathmandu to improve air quality data transparency.',
    goalAmount: 20000,
    imageUrl: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee',
    location: 'Kathmandu, Nepal',
    category: 'Environment',
    stats: { totalRaised: 8800, userTotal: 6400, platformTotal: 2400, donorCount: 190 },
    detailPoints: [
      'Students host community science nights explaining AQI readings.',
      'Open data dashboards share real-time alerts with local media.',
      'Advocacy partners use data to push for cleaner transport policies.'
    ]
  },
  {
    _id: 'fallback-24',
    title: 'Mental Wellness Helpline',
    description: "Expand Nepal's youth mental health helpline with counselors and 24/7 support.",
    goalAmount: 20000,
    imageUrl: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773',
    location: 'Kathmandu, Nepal',
    category: 'Health',
    stats: { totalRaised: 10200, userTotal: 7800, platformTotal: 2400, donorCount: 220 },
    detailPoints: [
      'Counselors triage cases to in-person clinics within 24 hours.',
      'Chatbots in Nepali and Maithili offer self-care prompts overnight.',
      'User research informs national adolescent mental health policy.'
    ]
  },
  {
    _id: 'fallback-25',
    title: 'Rasuwa Earthquake Resilience Hub',
    description: 'Build a community resilience hub in Rasuwa with supplies, training, and shelter stockpiles.',
    goalAmount: 24000,
    imageUrl: 'https://images.unsplash.com/photo-1509099836639-18ba1795216d',
    location: 'Rasuwa, Nepal',
    category: 'Emergency',
    stats: { totalRaised: 11000, userTotal: 8300, platformTotal: 2700, donorCount: 200 },
    detailPoints: [
      'Hub stores solar chargers, clean water kits, and emergency shelter tents.',
      'Quarterly drills prep schools and cooperatives for rapid response.',
      'Local youth map hazard routes feeding into municipal planning.'
    ]
  }
];

export default fallbackCampaigns;
