import { Globe, Layers, Smartphone, Cpu, Palette, TrendingUp } from 'lucide-react'

const ICONS = {
  Globe,
  Layers,
  Smartphone,
  Cpu,
  Palette,
  TrendingUp,
}

export default function ServiceIcon({ name }) {
  const Icon = ICONS[name] || Layers
  return <Icon />
}
