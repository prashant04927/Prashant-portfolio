export const personalInfo = {
  name: 'Prashant Singh',
  role: 'Full Stack Developer',
  tagline: 'Crafting Immersive Digital Experiences',
  email: 'prashantsingh04927@gmail.com',
  location: 'India,Uttar Pradesh, Barabanki',
  bio: `I'm a creative developer passionate about blending cutting-edge technology with stunning design. With over 8 years of experience, I transform complex problems into elegant, user-centric solutions that push the boundaries of web development.

My expertise spans from interactive 3D experiences to performant single-page applications, always focusing on creating memorable digital moments that captivate and engage users.`,
  resumeUrl: '#',
  social: {
    github: 'https://github.com',
    linkedin: 'https://www.linkedin.com/in/prashant-singh-605b54379?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    Instagram: 'https://www.instagram.com/prashant_singh_091?igsh=MTVjYWtncmZ4MG8xMw==',
  },
};

export const skills = [
  { name: 'React / Next.js', level: 95, color: '#00f5ff' },
  { name: 'TypeScript', level: 92, color: '#3178c6' },
  { name: 'Three.js / WebGL', level: 88, color: '#00ffa3' },
  { name: 'Node.js', level: 85, color: '#68a063' },
  { name: 'UI/UX Design', level: 90, color: '#ff6b6b' },
  { name: 'Motion Design', level: 87, color: '#fbbf24' },
];

export const techStack = [
  { name: 'React', icon: '⚛️' },
  { name: 'Next.js', icon: '▲' },
  { name: 'TypeScript', icon: 'TS' },
  { name: 'Three.js', icon: '🎮' },
  { name: 'GSAP', icon: '⚡' },
  { name: 'Framer Motion', icon: '🎬' },
  { name: 'Tailwind CSS', icon: '🎨' },
  { name: 'Node.js', icon: '🟢' },
  { name: 'PostgreSQL', icon: '🐘' },
  { name: 'AWS', icon: '☁️' },
];

export const projects = [
  {
    id: 1,
    title: 'Nebula Finance',
    description: 'A next-gen DeFi platform with immersive 3D visualizations and real-time market data. Features complex trading algorithms and a stunning user interface.',
    image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    tags: ['React', 'Three.js', 'Web3', 'Node.js'],
    liveUrl: '#',
    githubUrl: '#',
    featured: true,
  },
  {
    id: 2,
    title: 'Quantum Studio',
    description: 'Creative agency website with parallax storytelling and cinematic animations. Awarded Site of the Day on Awwwards.',
    image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    tags: ['Next.js', 'GSAP', 'WebGL', 'Figma'],
    liveUrl: '#',
    githubUrl: '#',
    featured: true,
  },
  {
    id: 3,
    title: 'Echo Music',
    description: 'AI-powered music streaming platform with personalized playlists and spatial audio experiences. Integrates with smart home devices.',
    image: 'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    tags: ['React', 'TensorFlow', 'Web Audio', 'Python'],
    liveUrl: '#',
    githubUrl: '#',
    featured: true,
  },
  {
    id: 4,
    title: 'Atlas Maps',
    description: 'Interactive geospatial visualization platform for urban planning with real-time data streaming and collaborative features.',
    image: 'https://images.pexels.com/photos/2653362/pexels-photo-2653362.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    tags: ['Mapbox', 'React', 'D3.js', 'PostGIS'],
    liveUrl: '#',
    githubUrl: '#',
    featured: false,
  },
  {
    id: 5,
    title: 'Pulse Health',
    description: 'Health and wellness tracking app with AI-driven insights, wearable integrations, and beautiful data visualizations.',
    image: 'https://images.pexels.com/photos/4047027/pexels-photo-4047027.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    tags: ['React Native', 'HealthKit', 'TensorFlow', 'Node.js'],
    liveUrl: '#',
    githubUrl: '#',
    featured: false,
  },
  {
    id: 6,
    title: 'Zero Waste',
    description: 'Sustainability platform connecting eco-conscious consumers with local businesses. Gamified experience with rewards.',
    image: 'https://images.pexels.com/photos/3184296/pexels-photo-3184296.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    tags: ['Vue.js', 'Laravel', 'PostgreSQL', 'Redis'],
    liveUrl: '#',
    githubUrl: '#',
    featured: false,
  },
];

export const experience = [
  {
    id: 1,
    role: 'Lead Creative Developer',
    company: 'Studio X',
    companyUrl: '#',
    period: '2022 - Present',
    description: 'Leading a team of 8 developers creating award-winning web experiences for Fortune 500 clients. Shipped 20+ projects with 5 Awwwards recognitions.',
    highlights: [
      'Architected the 3D rendering pipeline used across all projects',
      'Mentored junior developers and established coding standards',
      'Reduced page load times by 40% through performance optimization',
    ],
    type: 'work',
  },
  {
    id: 2,
    role: 'Senior Frontend Engineer',
    company: 'TechVision Labs',
    companyUrl: '#',
    period: '2020 - 2022',
    description: 'Built interactive data visualizations and real-time dashboards for enterprise clients. Specialized in WebGL and canvas-based graphics.',
    highlights: [
      'Developed custom WebGL shaders for unique visual effects',
      'Created a component library used across 15+ products',
      'Led the migration from jQuery to React for legacy applications',
    ],
    type: 'work',
  },
  {
    id: 3,
    role: 'Frontend Developer',
    company: 'Creative Agency Co',
    companyUrl: '#',
    period: '2018 - 2020',
    description: 'Crafted responsive websites and web applications for diverse clients ranging from startups to established brands.',
    highlights: [
      'Delivered 50+ client projects on time and within budget',
      'Introduced modern build tools and testing practices',
      'Won agency\'s first Awwwards Site of the Day',
    ],
    type: 'work',
  },
  {
    id: 4,
    role: 'M.S. Computer Science',
    company: 'Stanford University',
    companyUrl: '#',
    period: '2016 - 2018',
    description: 'Specialized in Human-Computer Interaction and Graphics. Thesis focused on real-time 3D rendering techniques for web applications.',
    highlights: [
      'Published paper on WebGL performance optimization',
      'Teaching assistant for CS147: Design with Intent',
      'Won Hackathon award for AR visualization tool',
    ],
    type: 'education',
  },
];

export const services = [
  {
    id: 1,
    title: 'Web Development',
    description: 'Custom web applications built with modern frameworks, optimized for performance, scalability, and exceptional user experience.',
    icon: 'Code',
    features: ['React/Next.js', 'TypeScript', 'API Integration', 'Performance Optimization'],
  },
  {
    id: 2,
    title: '3D & WebGL',
    description: 'Immersive 3D experiences, interactive visualizations, and creative coding projects that push the boundaries of the web.',
    icon: 'Box',
    features: ['Three.js', 'WebGL Shaders', '3D Animations', 'VR/AR Experiences'],
  },
  {
    id: 3,
    title: 'UI/UX Design',
    description: 'User-centered design solutions that combine aesthetics with functionality, creating memorable digital experiences.',
    icon: 'Palette',
    features: ['Figma', 'Prototyping', 'Design Systems', 'User Research'],
  },
  {
    id: 4,
    title: 'Motion Design',
    description: 'Smooth animations and micro-interactions that bring interfaces to life, enhancing engagement and delighting users.',
    icon: 'Sparkles',
    features: ['GSAP', 'Framer Motion', 'Scroll Animations', 'SVG Animation'],
  },
];

export const testimonials = [
  {
    id: 1,
    name: 'Sarah Johnson',
    role: 'Head of Digital, Fortune Media',
    avatar: 'https://images.pexels.com/photos/7749090/pexels-photo-7749090.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
    quote: 'Alex transformed our digital presence completely. The website he built for us won Site of the Day and drove 300% more engagement. Working with him was an absolute pleasure.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Michael Park',
    role: 'CTO, TechStart Inc',
    avatar: 'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
    quote: 'The 3D visualization platform Alex developed for us became our key differentiator. His technical depth combined with design sensibility is rare and invaluable.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Elena Rodriguez',
    role: 'Creative Director, Brand X',
    avatar: 'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
    quote: 'Alex doesn\'t just build websites; he creates experiences. Every scroll, every transition, every interaction is thoughtfully crafted. True artist at work.',
    rating: 5,
  },
  {
    id: 4,
    name: 'David Kim',
    role: 'Founder, CryptoVault',
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
    quote: 'Working with Alex was a game-changer for our DeFi platform. He brought our vision to life with stunning 3D visuals and buttery-smooth animations.',
    rating: 5,
  },
];

export const stats = [
  { label: 'Years Experience', value: '8+' },
  { label: 'Projects Completed', value: '150+' },
  { label: 'Awards Won', value: '25+' },
  { label: 'Happy Clients', value: '80+' },
];
