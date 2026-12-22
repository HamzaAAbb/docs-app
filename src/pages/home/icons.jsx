import {
  Cpu, Gpu, MemoryStick, Database,
  Waves, BrainCircuit, ChartColumn, FlaskConical, Dna, Cog,
  BookOpen, ClipboardList,
} from 'lucide-react'

// Icon names used in homeText.js → how each style draws them.

// Line icons (used by all Home page options)
export const LINE_ICONS = {
  cpu: Cpu,
  gpu: Gpu,
  memory: MemoryStick,
  storage: Database,
  simulation: Waves,
  ai: BrainCircuit,
  data: ChartColumn,
  chemistry: FlaskConical,
  life: Dna,
  engineering: Cog,
  guide: BookOpen,
  request: ClipboardList,
}

export function LineIcon({ name, size = 22, className }) {
  const Icon = LINE_ICONS[name]
  return Icon ? <Icon size={size} strokeWidth={1.75} className={className} aria-hidden="true" /> : null
}
