import { SITE, FAQS, waLink } from '../data/site.js'
import { SERVICES } from '../data/services.js'
import { PROJECTS } from '../data/projects.js'
import { PRICING } from '../data/pricing.js'

export const QUICK_REPLIES = [
  'Website pricing',
  'POS & billing',
  'View projects',
  'IoT solutions',
  'Get a quote',
]

function formatPlanSummary(key) {
  const cat = PRICING.find((p) => p.key === key)
  if (!cat) return ''
  return cat.plans.map((p) => `• **${p.name}**: ${p.price} — ${p.audience}`).join('\n')
}

function matchesAny(text, terms) {
  return terms.some((term) => {
    const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    if (term.length <= 4 && /^[a-z0-9]+$/i.test(term)) {
      return new RegExp(`\\b${escaped}\\b`, 'i').test(text)
    }
    return text.includes(term)
  })
}

export function getLocalReply(rawInput) {
  const text = (rawInput || '').toLowerCase().trim()

  // Greetings (word-boundary match so words like "vehicle" don't trigger "hi")
  if (
    /\b(hi|hello|hey|ayubowan|good morning|good afternoon|good evening)\b/.test(text) &&
    text.length < 30
  ) {
    return {
      text: `Hi! Welcome to **${SITE.name}** — *${SITE.tagline}*. I can help with website packages, POS & management systems, IoT builds, past projects, or getting a quote. What are you looking to build?`,
      links: [
        { label: 'View Pricing', to: '/pricing' },
        { label: 'Our Work', to: '/projects' },
      ],
    }
  }

  // Contact / Quote / Start project
  if (
    matchesAny(text, [
      'contact', 'call', 'phone', 'number', 'whatsapp', 'email', 'address',
      'location', 'where', 'weliweriya', 'gampaha', 'quote', 'start', 'hire',
      'talk', 'meet', 'book', 'consult', 'inquiry',
    ])
  ) {
    return {
      text: `You can reach **${SITE.name}** directly:\n• **Phone / WhatsApp:** ${SITE.phone}\n• **Email:** ${SITE.email}\n• **Location:** ${SITE.place}\n\nSend us your requirements on WhatsApp for the fastest quote!`,
      links: [
        { label: 'WhatsApp Us', href: waLink('Hi DT SOLUTION, I would like a quote for my project.') },
        { label: 'Contact Page', to: '/contact' },
      ],
    }
  }

  // Specific pricing categories
  if (matchesAny(text, ['pos', 'billing', 'inventory', 'shop', 'stock', 'barcode', 'invoice', 'retail', 'supermarket'])) {
    return {
      text: `Here are our **Billing & Inventory** starting packages:\n${formatPlanSummary('Billing & Inventory')}\n\nOffline desktop, cloud web, or multi-branch setups are all available.`,
      links: [
        { label: 'Full Pricing', to: '/pricing' },
        { label: 'Request POS Quote', href: waLink('Hi DT SOLUTION, I want details about a Billing / POS system.') },
      ],
    }
  }

  if (matchesAny(text, ['iot', 'esp32', 'arduino', 'gps', 'sensor', 'smart bin', 'hardware', 'embedded', 'automation'])) {
    return {
      text: `Our **IoT & Embedded Systems** connect real hardware with live cloud dashboards:\n${formatPlanSummary('IoT & Embedded')}\n\n*(Hardware components are billed at cost.)*`,
      links: [
        { label: 'See Smart Bin Project', to: '/projects' },
        { label: 'Discuss IoT Build', href: waLink('Hi DT SOLUTION, I want to discuss an IoT / ESP32 project.') },
      ],
    }
  }

  if (matchesAny(text, ['vehicle', 'dealership', 'car', 'salon', 'gym', 'rental', 'tool', 'lms', 'management system', 'custom system', 'software'])) {
    return {
      text: `We build custom **Management Systems** tailored to your workflow — including vehicle dealership, tool rental, salon, gym, and LMS platforms:\n${formatPlanSummary('Management Systems')}`,
      links: [
        { label: 'Explore Work', to: '/projects' },
        { label: 'Get Custom Quote', href: waLink('Hi DT SOLUTION, I need a custom management system.') },
      ],
    }
  }

  if (matchesAny(text, ['website', 'web', 'ecommerce', 'e-commerce', 'online store', 'landing', 'seo', 'domain', 'hosting'])) {
    return {
      text: `Here are our **Website** starting packages:\n${formatPlanSummary('Websites')}\n\nDomain (Rs. 5,000–8,000/yr) and hosting (Rs. 10,000/yr) are kept separate so you always keep full ownership.`,
      links: [
        { label: 'Compare Packages', to: '/pricing' },
        { label: 'Start a Website', href: waLink('Hi DT SOLUTION, I would like to build a website.') },
      ],
    }
  }

  // General pricing (including Singlish)
  if (matchesAny(text, ['price', 'pricing', 'cost', 'rate', 'budget', 'lkr', 'rs', 'gana', 'ganan', 'kiyak', 'mila', 'package'])) {
    return {
      text: `All packages are priced transparently in LKR:\n• **Websites:** Rs. 40,000 – Rs. 120,000\n• **Billing & Inventory (POS):** Rs. 80,000 – Rs. 250,000\n• **Management Systems:** Rs. 120,000 – Rs. 350,000+\n• **IoT & Embedded:** Rs. 60,000 – Rs. 200,000+\n\nWhich type are you interested in?`,
      links: [
        { label: 'Full Pricing Table', to: '/pricing' },
        { label: 'Ask on WhatsApp', href: waLink('Hi DT SOLUTION, please share a quote for my project.') },
      ],
    }
  }

  // Offline / Hosting / Timeline / Support
  if (matchesAny(text, ['offline', 'internet', 'backup'])) {
    return { text: FAQS[0].a, links: [{ label: 'See POS Plans', to: '/pricing' }] }
  }
  if (matchesAny(text, ['time', 'long', 'days', 'week', 'deadline', 'duration', 'fast', 'timeline'])) {
    return { text: FAQS[1].a, links: [{ label: 'Get Timeline Quote', href: waLink('Hi DT SOLUTION, how long would my project take?') }] }
  }
  if (matchesAny(text, ['support', 'training', 'warranty', 'maintenance', 'install'])) {
    return { text: FAQS[3].a, links: [{ label: 'View Add-ons', to: '/pricing' }] }
  }

  // Projects / portfolio
  if (matchesAny(text, ['project', 'work', 'portfolio', 'example', 'sample', 'demo', 'built', 'case study'])) {
    const names = PROJECTS.map((p) => `• **${p.title}** (${p.category})`).join('\n')
    return {
      text: `Here are some of the systems & sites built by **${SITE.name}**:\n${names}`,
      links: [
        { label: 'Open Portfolio', to: '/projects' },
      ],
    }
  }

  // Services / Mobile / UI/UX / Marketing
  if (matchesAny(text, ['service', 'offer', 'mobile', 'app', 'flutter', 'ui', 'ux', 'design', 'logo', 'marketing', 'social media', 'do you'])) {
    const list = SERVICES.map((s) => `• **${s.title}**`).join('\n')
    return {
      text: `**${SITE.name}** covers 6 core service areas:\n${list}\n\nTell me which one fits your goal and I'll share details and pricing.`,
      links: [
        { label: 'View Services', to: '/services' },
        { label: 'Pricing', to: '/pricing' },
      ],
    }
  }

  // About / Founder
  if (matchesAny(text, ['about', 'founder', 'owner', 'who', 'dilina', 'team', 'company'])) {
    return {
      text: `**${SITE.name}** was founded by **${SITE.founder}** in **${SITE.shortPlace}**. We build tailored websites, POS & billing software, custom management systems, mobile apps, and IoT solutions for Sri Lankan businesses.`,
      links: [{ label: 'About Us', to: '/about' }],
    }
  }

  // Default helpful fallback
  return {
    text: `I'm not sure I caught all the details on that one, but I can help with **pricing, services, projects, timelines, or IoT/software systems**. For custom questions, our team replies fastest on WhatsApp (${SITE.phone}).`,
    links: [
      { label: 'Chat on WhatsApp', href: waLink(`Hi DT SOLUTION, I have a question: ${rawInput}`) },
      { label: 'View Services', to: '/services' },
    ],
  }
}
