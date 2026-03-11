export const problems = [
  {
    id: 1,
    title: 'Energy Access Challenges',
    description: 'Rural electrification still ongoing',
    detail: 'While India has achieved 99% electricity access through Saubhagya Yojana, rural areas still face challenges with reliable power supply and grid stability.',
    icon: 'Zap'
  },
  {
    id: 2,
    title: 'High Energy Costs',
    description: 'Rising electricity tariffs',
    detail: 'Increasing energy costs impact low-income households and small businesses, making clean energy adoption challenging for many communities.',
    icon: 'DollarSign'
  },
  {
    id: 3,
    title: 'Air Pollution',
    description: 'Coal-based power generation',
    detail: 'India\'s reliance on coal for 50% of electricity generation contributes to air pollution and health issues, particularly in industrial regions.',
    icon: 'CloudRain'
  },
  {
    id: 4,
    title: 'Grid Stability',
    description: 'Managing renewable intermittency',
    detail: 'As renewable energy capacity grows, managing grid stability and energy storage becomes critical for reliable power distribution across India.',
    icon: 'AlertTriangle'
  }
]

export const statistics = [
  { label: 'Electricity Access', value: 99, unit: '%', color: '#10b981' },
  { label: 'Renewable Capacity', value: 180, unit: 'GW', color: '#fbbf24' },
  { label: 'Solar Installations', value: 70, unit: 'GW', color: '#f59e0b' },
  { label: 'Wind Capacity', value: 43, unit: 'GW', color: '#3b82f6' }
]

export const chartData = [
  { year: '2015', renewable: 12, fossil: 88 },
  { year: '2017', renewable: 18, fossil: 82 },
  { year: '2019', renewable: 25, fossil: 75 },
  { year: '2021', renewable: 32, fossil: 68 },
  { year: '2023', renewable: 42, fossil: 58 },
  { year: '2025', renewable: 50, fossil: 50 }
]

export const energyMix = [
  { name: 'Solar', value: 40, color: '#fbbf24' },
  { name: 'Wind', value: 24, color: '#3b82f6' },
  { name: 'Hydro', value: 20, color: '#10b981' },
  { name: 'Other', value: 16, color: '#8b5cf6' }
]

export const solutions = [
  {
    id: 1,
    slug: 'solar',
    title: 'Solar Energy',
    description: 'India\'s fastest-growing renewable energy source with massive solar parks.',
    icon: 'Sun',
    benefits: ['Clean', 'Abundant', 'Scalable'],
    image: 'https://images.unsplash.com/photo-1509391366360-2e938d440dbb?w=1200&h=600&fit=crop',
    detailedDescription: 'India is one of the world\'s largest solar energy producers. With over 70 GW of installed solar capacity, India is rapidly expanding solar energy through large-scale solar parks and rooftop installations.',
    howItWorks: 'Solar panels contain photovoltaic cells that absorb sunlight and convert it into electricity. An inverter converts DC current to AC electricity for use in homes and businesses.',
    whySustainable: 'Solar energy produces zero emissions, requires minimal water, and has a small environmental footprint. India\'s abundant sunlight makes it ideal for solar energy generation.',
    applications: [
      'Bhadla Solar Park (Rajasthan) - 2,245 MW',
      'Pavagada Solar Park (Karnataka) - 2,050 MW',
      'Rooftop solar installations',
      'Solar water pumping for agriculture',
      'Off-grid solar systems'
    ],
    efficiency: '15-22% for commercial panels',
    costPerWatt: '₹40-₹60',
    lifespan: '25-30 years'
  },
  {
    id: 2,
    slug: 'wind',
    title: 'Wind Energy',
    description: 'India\'s second-largest renewable energy source with major wind farms.',
    icon: 'Wind',
    benefits: ['Efficient', 'Cost-effective', 'Sustainable'],
    image: 'https://images.unsplash.com/photo-1532996122724-8f3c2cd83c5d?w=1200&h=600&fit=crop',
    detailedDescription: 'India has over 43 GW of installed wind capacity, making it the fourth-largest wind power producer globally. Major wind installations are concentrated in Tamil Nadu, Gujarat, and Maharashtra.',
    howItWorks: 'Wind turbines have blades that catch the wind and rotate. This rotation drives a generator that produces electricity. Modern turbines can generate 2-15 MW of power.',
    whySustainable: 'Wind energy produces no greenhouse gases or air pollution. India\'s coastal and elevated regions have excellent wind resources for power generation.',
    applications: [
      'Muppandal Wind Farm (Tamil Nadu) - 1,500 MW',
      'Jaisalmer Wind Farm (Rajasthan) - 1,064 MW',
      'Offshore wind projects',
      'Hybrid wind-solar systems',
      'Industrial wind installations'
    ],
    efficiency: '35-45% capacity factor',
    costPerWatt: '₹50-₹75',
    lifespan: '20-25 years'
  },
  {
    id: 3,
    slug: 'hydropower',
    title: 'Hydropower',
    description: 'India\'s traditional renewable energy source with significant potential.',
    icon: 'Droplets',
    benefits: ['Reliable', 'Storage', 'Proven'],
    image: 'https://images.unsplash.com/photo-1513828583688-c52646db42da?w=1200&h=600&fit=crop',
    detailedDescription: 'Hydropower is India\'s largest renewable energy source, accounting for about 13% of total electricity generation. Major projects include dams across the Himalayas and Western Ghats.',
    howItWorks: 'Water flows through dams, driving turbines connected to generators. The force and volume of water determine the power output. Hydropower provides reliable baseload power.',
    whySustainable: 'Hydropower produces zero emissions and provides reliable, dispatchable power. It also supports irrigation, flood control, and water supply management.',
    applications: [
      'Bhakra Nangal Dam (Himachal Pradesh)',
      'Sardar Sarovar Dam (Gujarat)',
      'Tehri Dam (Uttarakhand)',
      'Run-of-river systems',
      'Pumped-storage facilities'
    ],
    efficiency: '85-90% (highest of all energy sources)',
    costPerWatt: '₹75-₹375',
    lifespan: '50-100 years'
  },
  {
    id: 4,
    slug: 'smart-grid',
    title: 'Smart Grid Technology',
    description: 'Modernizing India\'s electricity distribution system.',
    icon: 'Network',
    benefits: ['Efficient', 'Resilient', 'Flexible'],
    image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=1200&h=600&fit=crop',
    detailedDescription: 'India is implementing smart grid technology to optimize electricity distribution, reduce losses, and integrate renewable energy sources efficiently.',
    howItWorks: 'Smart grids use sensors, meters, and software to monitor and manage electricity flow in real-time. They integrate renewable energy sources and manage demand automatically.',
    whySustainable: 'Smart grids reduce energy waste, integrate renewable sources efficiently, and enable demand-response programs that lower overall consumption and emissions.',
    applications: [
      'Real-time grid monitoring',
      'Demand response programs',
      'Renewable energy integration',
      'Electric vehicle charging networks',
      'Microgrid systems in rural areas'
    ],
    efficiency: '5-15% energy savings',
    costPerWatt: 'Infrastructure investment',
    lifespan: '20-30 years'
  },
  {
    id: 5,
    slug: 'ev-charging',
    title: 'EV Charging Infrastructure',
    description: 'Supporting India\'s electric vehicle revolution.',
    icon: 'Battery',
    benefits: ['Clean Transport', 'Accessible', 'Future-ready'],
    image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=1200&h=600&fit=crop',
    detailedDescription: 'India is rapidly expanding EV charging infrastructure to support the adoption of electric vehicles. Major cities like Delhi, Mumbai, and Bengaluru are leading the charge.',
    howItWorks: 'Charging stations convert AC grid power to DC power for battery charging. Level 2 chargers (240V) are most common, while DC fast chargers are being deployed on highways.',
    whySustainable: 'When powered by renewable energy, EV charging eliminates transportation emissions. It reduces dependence on fossil fuels and improves air quality in urban areas.',
    applications: [
      'Home charging stations',
      'Workplace charging networks',
      'Public charging stations in cities',
      'Highway fast-charging corridors',
      'Fleet charging solutions'
    ],
    efficiency: '85-95% charging efficiency',
    costPerWatt: '₹25,000-₹1,00,000 per station',
    lifespan: '10-15 years'
  }
]

export const nearbyInstallations = [
  {
    id: 1,
    type: 'solar',
    name: 'Bhadla Solar Park',
    state: 'Rajasthan',
    location: 'Phalodi, Rajasthan',
    image: 'https://images.unsplash.com/photo-1509391366360-2e938d440dbb?w=400&h=300&fit=crop',
    capacity: '2,245 MW',
    description: 'One of the world\'s largest solar parks'
  },
  {
    id: 2,
    type: 'solar',
    name: 'Pavagada Solar Park',
    state: 'Karnataka',
    location: 'Pavagada, Karnataka',
    image: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?w=400&h=300&fit=crop',
    capacity: '2,050 MW',
    description: 'Major solar installation in South India'
  },
  {
    id: 3,
    type: 'wind',
    name: 'Muppandal Wind Farm',
    state: 'Tamil Nadu',
    location: 'Muppandal, Tamil Nadu',
    image: 'https://images.unsplash.com/photo-1532996122724-8f3c2cd83c5d?w=400&h=300&fit=crop',
    capacity: '1,500 MW',
    description: 'India\'s largest wind farm'
  },
  {
    id: 4,
    type: 'wind',
    name: 'Jaisalmer Wind Farm',
    state: 'Rajasthan',
    location: 'Jaisalmer, Rajasthan',
    image: 'https://images.unsplash.com/photo-1532996122724-8f3c2cd83c5d?w=400&h=300&fit=crop',
    capacity: '1,064 MW',
    description: 'Major wind installation in Rajasthan'
  },
  {
    id: 5,
    type: 'hydropower',
    name: 'Bhakra Nangal Dam',
    state: 'Himachal Pradesh',
    location: 'Himachal Pradesh',
    image: 'https://images.unsplash.com/photo-1513828583688-c52646db42da?w=400&h=300&fit=crop',
    capacity: '1,325 MW',
    description: 'Historic hydropower project in the Himalayas'
  },
  {
    id: 6,
    type: 'ev-charging',
    name: 'EV Charging Network',
    state: 'Multiple States',
    location: 'Major Cities - Delhi, Mumbai, Bengaluru',
    image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=400&h=300&fit=crop',
    capacity: '5,000+ stations',
    description: 'Expanding EV charging infrastructure across India'
  }
]
