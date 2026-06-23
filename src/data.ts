/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, BlogPost, Review } from './types';

export const productsData: Product[] = [
  {
    id: 'eco-digester-001',
    name: 'Bio-Loop Pro Smart Digester',
    tagline: 'High-speed automated indoor composting, Eskom load-shedding resilient.',
    description: 'The standard of luxury for indoor organic recycling, optimized for South African homes. Runs perfectly on solar backup battery systems during load shedding. The Bio-Loop Pro dehydrates, sterilizes, and blends food scraps into dry, nutrient-packed pre-compost in under 4 hours. Quiet, sleek, and entirely odorless.',
    price: 8999,
    rating: 4.9,
    reviewCount: 128,
    category: 'digesters',
    images: [
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1585624482413-3dd0de35c756?auto=format&fit=crop&q=80&w=800'
    ],
    specs: [
      { label: 'Processing Time', value: '3 - 4.5 Hours' },
      { label: 'Volume Capacity', value: '3.5 Liters' },
      { label: 'Odor Control', value: 'Double Activated Carbon + HEPA Filters' },
      { label: 'Energy Use', value: 'Under 0.7 kWh per cycle (Off-grid solar optimized)' },
      { label: 'Noise Level', value: 'Whisper operation (< 35 dB)' },
      { label: 'Material', value: 'Brushed Recycled Aluminum & Bio-Plastic' }
    ],
    carbonOffsetLbs: 320,
    stock: 14,
    status: 'In Stock',
    features: [
      'One-touch automatic multi-phase cycle',
      'Integrated carbon filter life monitoring',
      'Load-shedding auto-resume safety memory',
      'Dishwasher-safe ceramic-coated interior grinding bin',
      'Anti-jam smart motor override sensor'
    ]
  },
  {
    id: 'aero-bin-002',
    name: 'Terra-Aero Hot Composter',
    tagline: 'Dual-chamber aerobic thermal composter, tailored for the SA climate.',
    description: 'Transform weeks of waiting into days under the warm South African sun. The Terra-Aero features structural high-density food-grade insulation that retains massive internal heat up to 60°C—ideal for rapid biological breakdown. Perfect for suburban Gauteng gardens or Cape coastal breezes.',
    price: 4299,
    rating: 4.7,
    reviewCount: 94,
    category: 'compost',
    images: [
      'https://images.unsplash.com/photo-1622383563227-04401ab4e5ea?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&q=80&w=800'
    ],
    specs: [
      { label: 'Total Volume', value: '220 Liters' },
      { label: 'Chambers', value: 'Dual independent compartments' },
      { label: 'Insulation', value: 'High-density UV-treated Expanded Polystyrene' },
      { label: 'Aero Flow', value: 'Adjustable sliding vents with stainless mesh' },
      { label: 'Frame', value: 'Heavy Duty Galvanized Rust-Resistant Coating (Coastal Safe)' }
    ],
    carbonOffsetLbs: 450,
    stock: 3,
    status: 'Low Stock',
    features: [
      'Ergonomic tumbling design for easy turning',
      'Internal aeration spikes speed breakdown',
      'Pest-proof Baboon and canine resistant safety locks',
      'Drainage tap for nutrient-rich leachate (compost tea)'
    ]
  },
  {
    id: 'eco-shredder-003',
    name: 'EcoSink Pulverizer XT',
    tagline: 'Heavy-duty under-sink food waste shredder with micro-filtration.',
    description: 'The smart approach to municipal waste reduction in South Africa. This heavy-duty motor mounts directly to standard SA sink drainage configurations. It uses high-torque grinding rings to shred kitchen scraps to micro-particles, easing municipal pipe congestion.',
    price: 6799,
    rating: 4.8,
    reviewCount: 81,
    category: 'bins',
    images: [
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=800'
    ],
    specs: [
      { label: 'Motor Power', value: '1.25 HP High-induction' },
      { label: 'Grinding Stage', value: '3-Stage micro-shred rings' },
      { label: 'Chamber Material', value: 'Anti-corrosive Titanium alloy' },
      { label: 'Control', value: 'Air pressure wall switch' }
    ],
    carbonOffsetLbs: 210,
    stock: 25,
    status: 'In Stock',
    features: [
      'SoundSeal-Plus noise dampening casing',
      'Reverse-auto action grid clearing system',
      'Standard anti-microbial splash guard included'
    ]
  },
  {
    id: 'curbside-bin-004',
    name: 'EcoLoop Odor-Lock Curbside Bin',
    tagline: 'Silicone-sealed SA-durable bin for regional waste sorting.',
    description: 'Perfect for South African metropolitan sorting schemes. Includes an airtight silicone gasket seal and integrated heavy-duty lid latch to secure scraps from suburban wild monkeys, dogs, and pets. Built to withstand blistering Highveld heat.',
    price: 1350,
    rating: 4.6,
    reviewCount: 165,
    category: 'bins',
    images: [
      'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&q=80&w=800'
    ],
    specs: [
      { label: 'Capacity', value: '30 Liters' },
      { label: 'Weight Limit', value: '25 kg load limit' },
      { label: 'Material', value: '100% Recycled Post-Consumer Plastics' },
      { label: 'Odor Control', value: 'Silicone gasket + activated bamboo carbon pouch' }
    ],
    carbonOffsetLbs: 150,
    stock: 42,
    status: 'In Stock',
    features: [
      'Comfort-grip steel handle lock-hinge',
      'Replaceable carbon cartridge inside lid-pocket',
      'UV-stabilized outdoor-ready charcoal coloring'
    ]
  },
  {
    id: 'myco-starter-005',
    name: 'Myco-Boost Bio-Accelerator',
    tagline: 'Activated bacterial & fungal spore inoculant for bokashi & heaps.',
    description: 'Supercharge any composting heap or Bokashi bucket. This organic bio-inoculant combines proprietary local mycorrhizae strains, high-activity enzymes, and a premium South African biochar base. Shortens carbon breakdown times drastically.',
    price: 499,
    rating: 4.9,
    reviewCount: 320,
    category: 'compost',
    images: [
      'https://images.unsplash.com/photo-1560493676-04071c5f467b?auto=format&fit=crop&q=80&w=800'
    ],
    specs: [
      { label: 'Weight', value: '2.5 kg Resealable Bag' },
      { label: 'Target Ratio', value: 'Treats up to 500 kg of compost' },
      { label: 'Active Spores', value: 'Rhizopus, Trichoderma, Bacillus spores' }
    ],
    carbonOffsetLbs: 80,
    stock: 120,
    status: 'In Stock',
    features: [
      '100% organic and non-toxic certified compound',
      'Recharges depleted garden soils with nutritious local soil flora',
      'Includes handy reusable measuring scoop'
    ]
  },
  {
    id: 'consulting-006',
    name: 'SME Food Waste Audit & Consultation',
    tagline: 'Professional SA commercial site logistics & zero-waste planning.',
    description: 'Unlock major B-BBEE ESG integration benefits, comply with the latest Western Cape & Gauteng waste diversion standards, and slash kitchen waste margins. Our leading green auditors perform on-site audits in Cape Town, JHB, Durban, and Pretoria.',
    price: 26999,
    rating: 5.0,
    reviewCount: 46,
    category: 'consulting',
    images: [
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800'
    ],
    specs: [
      { label: 'Service Duration', value: '3-Week direct review & formal report' },
      { label: 'Deliverables', value: 'ZAR Carbon Offset Certificate + Municipal Compliance Map' },
      { label: 'Best Suited For', value: 'Wine estates, high-end safaris, lodges, hotels, corporates' }
    ],
    carbonOffsetLbs: 2400,
    stock: 1,
    status: 'Pre-Order',
    features: [
      'Full kitchen staff physical waste separation workshop',
      'Local food charity integration setup',
      'Official EarthLoop Green Business storefront wall plaque & digital seal'
    ]
  }
];

export const reviewsData: Record<string, Review[]> = {
  'eco-digester-001': [
    {
      id: 'rev-01',
      userName: 'Isabella Vance (Constantia)',
      rating: 5,
      title: 'Flawless addition to a designer kitchen',
      comment: 'I was hesitant about having a waste device visible in my minimalist Cape Town kitchen, but this unit of brushed aluminum is beautiful. It operates so quietly, and is remarkably efficient during load shedding windows.',
      date: 'May 12, 2026',
      verified: true
    },
    {
      id: 'rev-02',
      userName: 'Edward Kim (Stellenbosch)',
      rating: 4,
      title: 'Works incredibly fast, check dimensions',
      comment: 'It takes my morning organic scraps and vineyard waste and converts them to fine material. My kitchen waste output dropped by 90%. Excellent for generating organic top-soil compost.',
      date: 'June 02, 2026',
      verified: true
    }
  ],
  'aero-bin-002': [
    {
      id: 'rev-03',
      userName: 'George Henderson (Sandton)',
      rating: 5,
      title: 'Retains serious heat even on cool Highveld nights',
      comment: 'Living in Sandton, backyard piles can go dormant during dry winter months. This insulated tumbler sits active at 60 degrees. The double action keeps the organic greens perfectly aerated with minimal effort. Outstanding product.',
      date: 'April 20, 2026',
      verified: true
    }
  ]
};

export const blogPostsData: BlogPost[] = [
  {
    id: 'b-01',
    title: 'The Nitrogen-Carbon Soil Ratio Masterclass',
    excerpt: 'Unlock rich organic South African garden soil by balancing "Greens" and "Browns" perfectly.',
    content: `Great composting isn't an accident. It is chemical-microbial precision. The key to healthy soil regeneration in South Africa lies in sustaining the ideal Carbon to Nitrogen ratio (C:N), which ideally rests at 30:1.

## What Are Greens and Browns?
- **Greens (Nitrogen-Rich):** Fresh food scraps, wet coffee grounds, green garden clippings, pruning waste. They provide protein and fuel multiplication for organic soil organisms.
- **Browns (Carbon-Rich):** Dry crisp leaves, untreated sawdust, paper bags, cardboard sheets. They construct cellular structure and supply respiratory energy.

## The Common Pitfall: Odor and Mud
If you observe a strong ammonia scent, your pile is too high in "Greens". Simply turn in shredded leaves or newspaper to instantly neutralize. If breakdown stalls, you are too "Brown"—agitate with active water and kitchen scrap fertilizer. Balance is everything.`,
    category: 'Soil Science',
    readTime: '6 Min Read',
    date: 'June 15, 2026',
    image: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&q=80&w=800',
    tags: ['Soil Chemistry', 'Urban Composting', 'Eco Living'],
    author: {
      name: 'Dr. Clara Thorne',
      role: 'Soil Microbiologist',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150'
    }
  },
  {
    id: 'b-02',
    title: 'Modern ESG: Reducing Corporate Waste Compliance',
    excerpt: 'How premium hospitality and safari venues convert waste management from a liability into real marketing value.',
    content: `Environmental, Social, and Governance (ESG) targets, coupled with local municipal organic landfill landfill bans (such as the Western Cape organic waste landfill ban), are forcing a dramatic rewrite of standard corporate disposal channels. For restaurants, wine estates, and business hubs, landfill disposal represents a massive waste of resources.

## The Numbers Speak
Organic material makes up roughly 42% of modern South African kitchen disposal waste. Multi-site managers are shifting waste towards high-capacity digital digesters and structured curbside compost programs to hit their sustainability goals.

## Key Operational Steps
1. **Source Audit**: Isolate prep scrap from client plate remnants.
2. **On-Site Pre-compaction**: Reduce moisture volume by 80% with electric digesters.
3. **Public Metrics Reporting**: Showcase monthly carbon tons mitigated directly to customer newsletters. Modern luxury is green transparency.`,
    category: 'Corporate Sustainability',
    readTime: '8 Min Read',
    date: 'May 28, 2026',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=800',
    tags: ['Corporate Compliance', 'Eco-Brand Strategy', 'Sustainability'],
    author: {
      name: 'Julian Sterling',
      role: 'ESG Principal Auditor',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=150'
    }
  }
];

export const faqsData = [
  {
    q: 'Does the Bio-Loop Smart Digester produce compost immediately?',
    a: 'It outputs dry, sterile, hyper-nutrient "pre-compost" chips, ready to integrate into your topsoil as fertilizer or directly feed an organic worm farm. It is fully resilient during daily Eskom load shedding and will auto-resume safely!'
  },
  {
    q: 'How often do the double carbon air filters require replacement?',
    a: 'Under standard daily kitchen cycles, filters maintain absolute absorption for 4 to 6 months. Replacement cartridges are locally stocked and distributed in South Africa.'
  },
  {
    q: 'Will the Terra-Aero Hot Composter attract wildlife or pests?',
    a: 'No. The unit features heavy-duty galvanized structural frames with thick rigid plastic walls, double pest-proof air ventilation grates, and dual locks designed to keep out local urban wildlife (including baboons and dogs).'
  },
  {
    q: 'Do you provide carbon credit certification for South African businesses?',
    a: 'Yes, with our SME consulting package. We coordinate verified waste carbon tracking and supply annual certification and dynamic badge links to display your brand\'s actual compliance impact and boost carbon audit scores.'
  }
];

export const testimonialsData = [
  {
    quote: "Integrating EarthLoop shifted our Franschhoek wine estate organic management pipeline. Over 4 tons of weekly grape skins and food scrap never saw a landfill—saving logistics costs while solidifying our sustainability targets beautifully.",
    author: "Elena Montero",
    role: "Sustainability Director, Franschhoek Valley Vineyards",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=150"
  },
  {
    quote: "Earthy, aesthetic, and completely noiseless. The Bio-Loop Pro sits alongside our high-end espresso machine on our Constantia marble kitchen island. Perfectly aligned with SA load-shedding conscious appliances.",
    author: "Alastair Reed",
    role: "Minimalist Kitchen Architect (Cape Town)",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=150"
  }
];
