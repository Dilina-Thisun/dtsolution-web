import { MessageCircle } from 'lucide-react'
import { waLink } from '../data/site.js'

export default function WhatsAppFab() {
  return (
    <a
      className="wa-fab"
      href={waLink('Hi DT SOLUTION, I have a question about your IT services.')}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with DT SOLUTION on WhatsApp"
    >
      <MessageCircle />
      <span>WhatsApp Us</span>
    </a>
  )
}
