import { PackageDetail, PortfolioProject } from './types';

export const PACKAGES: PackageDetail[] = [
  {
    id: 'standard',
    name: 'STANDARD PACKAGE',
    subtitle: 'Strategic execution for high-growth enterprises and startups.',
    colorTheme: 'gold',
    features: {
      website: true,
      application: true,
      software: true,
      maintenance: false,
    },
    devPaymentPercentage: 30,
    description: 'A complete end-to-end development cycle perfect for launch-ready solutions. Filmera handles creative branding and visual identity, while SMG builds and deploys your core custom Website, Application, and Software suite.',
  },
  {
    id: 'pro',
    name: 'PRO PACKAGE',
    subtitle: 'Continuous premium alignment with persistent engineering, hosting & scaling.',
    colorTheme: 'blue',
    features: {
      website: true,
      application: true,
      software: true,
      maintenance: true,
    },
    devPaymentPercentage: 20,
    maintenancePaymentPercentage: 8,
    description: 'The ultimate professional alliance. Includes full-suite development with a reduced initial payment plus high-fidelity perpetual maintenance, server optimization, and on-demand engineering iterations matching your growth velocity.',
  }
];

export const CORE_FEATURES_EXPLANATION = [
  {
    key: 'website',
    name: 'WEBSITE DEVELOPMENT',
    description: 'High-performance interactive web presence designed by Filmera & built by SMG. Features custom aesthetics, responsive layouts, speed optimization, and rigid search engine optimization (SEO).',
  },
  {
    key: 'application',
    name: 'APPLICATION SYSTEMS',
    description: 'Cross-platform mobile and web applications built using cutting-edge frameworks. Smooth navigation, intuitive user flows, and robust client/server integration.',
  },
  {
    key: 'software',
    name: 'CUSTOM SOFTWARE',
    description: 'Tailored enterprise solutions, secure microservices, API integrations, and scalable databases designed to automate business operations and support high concurrent traffic.',
  },
  {
    key: 'maintenance',
    name: 'PERPETUAL MAINTENANCE',
    description: 'Exclusive to the Pro Package. Continuous cloud orchestration, security patch deployments, regular feature enhancements, and active server health monitoring managed directly by SMG.',
  }
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'cine-flow',
    title: 'CineFlow Streaming Platform',
    category: 'Media & Entertainment',
    description: 'A next-generation on-demand video portal. Filmera directed the cinematic cinematic branding, theater-mode UI, and visual identity, while SMG engineered the ultra-low latency video pipelines and adaptive content CDN.',
    image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=1025&auto=format&fit=crop',
    tags: ['Next.js', 'HLS Streaming', 'Tailwind', 'CDN Optimization'],
    client: 'CineFlow global',
    packageType: 'pro'
  },
  {
    id: 'apex-vault',
    title: 'Apex Secure Fintech Suite',
    category: 'Finance Technology',
    description: 'High-frequency transaction dashboard featuring military-grade encryption. Filmera designed the highly intuitive data visualization panels, while SMG built the resilient real-time processing engine.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1020&auto=format&fit=crop',
    tags: ['React', 'WebSocket', 'Tailwind', 'PostgreSQL'],
    client: 'Apex Capital',
    packageType: 'standard'
  },
  {
    id: 'aero-erp',
    title: 'AeroCloud ERP Ecosystem',
    category: 'Industrial Systems',
    description: 'An all-in-one logistics tracking system. Filmera established the clear visual system and color-coded statuses, and SMG integrated IoT tracking modules and a multi-region synchronized database.',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1020&auto=format&fit=crop',
    tags: ['TypeScript', 'IoT Gateway', 'Rust', 'Cloud SQL'],
    client: 'AeroGroup Logistics',
    packageType: 'pro'
  }
];

export const COLLABORATORS_INFO = {
  filmera: {
    name: 'FILMERA',
    role: 'PARENT COMPANY',
    logoSlogan: 'VISION & STRATEGIC BRANDING',
    color: 'from-amber-400 to-amber-600',
    glowColor: 'rgba(255, 196, 77, 0.4)',
    description: 'Filmera commands the creative vanguard. Established as a benchmark of visual superiority, Filmera manages product design, strategic branding, visual UX assets, and customer conversion layouts.',
    specialties: [
      'Visual Architecture & Concept Mapping',
      'Cinematic Identity & Media Production',
      'Conversion-Optimized Customer Journeys',
      'Corporate Design Standards & Guidelines'
    ]
  },
  smg: {
    name: 'SMG (Self Mark Group)',
    role: 'SUBSIDIARY COMPANY',
    logoSlogan: 'ENGINEERING & INFRASTRUCTURE',
    color: 'from-cyan-400 to-blue-500',
    glowColor: 'rgba(0, 210, 255, 0.4)',
    description: 'SMG translates visionary models into highly-scalable concrete systems. Acting as the engineering core, SMG orchestrates full-stack software development, cloud orchestration, and long-term tech alignment.',
    specialties: [
      'Full-Stack Web & Native Development',
      'Secure High-Performance DB Schemes',
      'API Integration & Orchestration Layers',
      'Continuous Cloud Monitoring & DevOps'
    ]
  }
};
