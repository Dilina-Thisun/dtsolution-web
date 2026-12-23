import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { FAQS } from '../data/site.js'

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <div className="faq-list">
      {FAQS.map((item, idx) => {
        const isOpen = openIndex === idx
        return (
          <div key={item.q} className={`faq-item${isOpen ? ' open' : ''}`}>
            <button
              type="button"
              className="faq-trigger"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? -1 : idx)}
            >
              <span>{item.q}</span>
              <ChevronDown />
            </button>
            {isOpen && <div className="faq-answer">{item.a}</div>}
          </div>
        )
      })}
    </div>
  )
}
