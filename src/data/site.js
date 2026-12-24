export const SITE = {
  name: 'DT SOLUTION',
  tagline: 'Smart Solutions for a Better Tomorrow',
  shortDesc:
    'Sri Lanka-based IT company building high-performance websites, POS & billing software, custom management systems, mobile apps, and IoT solutions.',
  phone: '+94 76 878 0959',
  phoneHref: 'tel:+94768780959',
  wa: 'https://wa.me/94768780959',
  email: 'dilinathisun@gmail.com',
  emailHref: 'mailto:dilinathisun@gmail.com',
  place: 'Weliweriya, Gampaha District, Sri Lanka',
  shortPlace: 'Weliweriya, Sri Lanka',
  serviceArea: 'Island-wide across Sri Lanka & remote international clients',
  hours: 'Please message us on WhatsApp to confirm current hours or book an appointment',
  founder: 'Dilina Thisun Adikari',
  founderRole: 'Founder & Lead Software Engineer',
  fb: 'https://web.facebook.com/profile.php?id=61591650398715',
  ig: 'https://www.instagram.com/dtsolution.lk',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Weliweriya,Sri+Lanka',
  mapEmbedUrl: 'https://maps.google.com/maps?q=Weliweriya,Sri%20Lanka&t=&z=13&ie=UTF8&iwloc=&output=embed',
}

export const waLink = (message) =>
  `${SITE.wa}?text=${encodeURIComponent(message)}`

export const asset = (path) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`

export const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/projects', label: 'Work' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Discover & Assess',
    desc: 'We study your daily workflow, customers, and bottlenecks to define the exact scope before writing code.',
  },
  {
    num: '02',
    title: 'UI/UX Design',
    desc: 'Interactive wireframes and polished screens you review and approve so there are zero surprises.',
  },
  {
    num: '03',
    title: 'Build & Demo',
    desc: 'Clean, scalable architecture with milestone demos on React, Node.js, Laravel, Flutter, or ESP32.',
  },
  {
    num: '04',
    title: 'Launch & Support',
    desc: 'Smooth deployment, on-site or remote staff training, documentation, and ongoing maintenance.',
  },
]

export const TECH_STACK = [
  { group: 'Frontend & Web', items: ['React', 'Next.js', 'Vite', 'HTML5 / CSS3', 'JavaScript'] },
  { group: 'Backend & APIs', items: ['Node.js', 'Laravel', 'PHP', 'REST APIs', 'Firebase'] },
  { group: 'Mobile & Desktop', items: ['Flutter', 'React Native', 'Offline Desktop Apps', 'PWA'] },
  { group: 'Data & IoT', items: ['MySQL', 'Firestore', 'ESP32 / Arduino', 'GPS & SMS Modules', 'Figma'] },
]

export const HIGHLIGHTS = [
  { label: 'Core Focus', value: 'Web, Software & IoT' },
  { label: 'Delivery', value: 'Cloud & Offline Ready' },
  { label: 'Pricing', value: 'Transparent LKR Plans' },
  { label: 'Support', value: 'Local SL Engineering' },
]

export const FAQS = [
  {
    q: 'Do your billing and management systems work offline?',
    a: 'Yes. Depending on your requirement, we deliver offline desktop systems (ideal for retail shops and warehouses without constant internet), cloud web systems accessible from anywhere, or hybrid setups with automated backups.',
  },
  {
    q: 'How long does it take to build a website or custom system?',
    a: 'Starter and business websites typically take 1 to 3 weeks. Billing, POS, and custom management systems usually take 3 to 8 weeks depending on the number of modules and hardware integrations.',
  },
  {
    q: 'Are domain and hosting included in website packages?',
    a: 'Domain registration (Rs. 5,000–8,000/year) and hosting setup (Rs. 10,000/year) are listed separately so you maintain full ownership and transparent renewal costs. We handle the complete setup and SSL configuration for you.',
  },
  {
    q: 'Do you provide staff training and support after launch?',
    a: 'Every package includes post-launch support ranging from 1 to 12 months. For software and POS deployments, we also offer on-site installation, barcode scanner/printer setup, data migration from Excel, and staff training.',
  },
  {
    q: 'How do I get an exact quote for my project?',
    a: 'Message us on WhatsApp or use the contact form with a brief outline of your business and required features. We review your needs and send a clear proposal with timeline and fixed LKR pricing.',
  },
]
