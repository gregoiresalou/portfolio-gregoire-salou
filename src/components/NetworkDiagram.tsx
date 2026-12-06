import { useState, type KeyboardEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRightLeft,
  Ban,
  Boxes,
  Bell,
  CheckCircle2,
  Globe,
  MonitorCog,
  MousePointerClick,
  Network,
  Radar,
  Server,
  ShieldHalf,
  Terminal,
} from 'lucide-react'
import { labNodes, type LabNode, type LabNodeId } from '../data/portfolioData'
import { RichText } from './ui'

// ---------------------------------------------------------------------------
// Style des briques (couleurs lisibles en mode sombre comme en mode clair)
// ---------------------------------------------------------------------------

type GroupId = 'proxmox' | 'lanSegment'
type BlockId = Exclude<LabNodeId, GroupId>

const nodeStyle: Record<LabNodeId, { icon: typeof Globe; color: string }> = {
  proxmox: { icon: MonitorCog, color: '#F97316' },
  lanSegment: { icon: Network, color: '#10B981' },
  wan: { icon: Globe, color: '#8B5CF6' },
  firewall: { icon: ShieldHalf, color: '#3B82F6' },
  lan: { icon: Server, color: '#6366F1' },
  wazuh: { icon: Radar, color: '#F59E0B' },
  vms: { icon: Boxes, color: '#14B8A6' },
  attack: { icon: Terminal, color: '#F43F5E' },
}

/** Briques contenues dans le Segment LAN (vmbr1). */
const lanMembers: LabNodeId[] = ['lan', 'wazuh', 'vms']

const mix = (color: string, pct: number, base = 'var(--surface)') => `color-mix(in srgb, ${color} ${pct}%, ${base})`

// ---------------------------------------------------------------------------
// Mises en page (desktop / mobile)
// ---------------------------------------------------------------------------

type LinkKind = 'link' | 'telemetry' | 'drop'

interface Box {
  x: number
  y: number
  w: number
  h: number
}

interface Layout {
  viewBox: string
  w: number
  h: number
  wide?: Partial<Record<BlockId, number>>
  font: number
  pos: Record<BlockId, [number, number]>
  container: Box
  header: [number, number]
  lanGroup: Box
  lanHeader: [number, number]
  legend?: [number, number]
  links: { d: string; kind: LinkKind; nodes: LabNodeId[]; label?: { text: string; x: number; y: number; anchor?: 'start' | 'middle' | 'end' } }[]
  dropBadge: [number, number]
}

const desktop: Layout = {
  viewBox: '0 0 800 530',
  w: 200,
  h: 66,
  wide: { firewall: 212, wan: 212 },
  font: 14.5,
  pos: { wan: [400, 48], firewall: [400, 205], lan: [132, 372], vms: [132, 456], wazuh: [378, 414], attack: [680, 414] },
  container: { x: 8, y: 104, w: 784, h: 414 },
  header: [28, 134],
  lanGroup: { x: 20, y: 296, w: 476, h: 206 },
  lanHeader: [36, 321],
  legend: [772, 134],
  links: [
    { d: 'M 400 81 L 400 172', kind: 'link', nodes: ['wan', 'firewall'], label: { text: 'vmbr0', x: 410, y: 152, anchor: 'start' } },
    { d: 'M 340 238 L 340 296', kind: 'link', nodes: ['firewall', 'lanSegment', ...lanMembers], label: { text: 'vmbr1', x: 332, y: 273, anchor: 'end' } },
    { d: 'M 470 238 L 680 381', kind: 'link', nodes: ['firewall', 'attack'], label: { text: 'vmbr2', x: 585, y: 300, anchor: 'start' } },
    { d: 'M 430 238 L 430 381', kind: 'telemetry', nodes: ['firewall', 'wazuh', 'lanSegment'], label: { text: 'alertes', x: 438, y: 273, anchor: 'start' } },
    { d: 'M 232 372 H 255 V 404 H 278', kind: 'telemetry', nodes: ['lan', 'wazuh', 'lanSegment'], label: { text: 'logs', x: 255, y: 362 } },
    { d: 'M 232 456 H 255 V 424 H 278', kind: 'telemetry', nodes: ['vms', 'wazuh', 'lanSegment'] },
    { d: 'M 496 414 L 580 414', kind: 'drop', nodes: ['lanSegment', 'attack', 'firewall', ...lanMembers] },
  ],
  dropBadge: [538, 414],
}

const mobile: Layout = {
  viewBox: '0 0 390 680',
  w: 160,
  h: 60,
  wide: { firewall: 220, wazuh: 200, attack: 200 },
  font: 12,
  pos: { wan: [280, 38], firewall: [190, 185], lan: [104, 330], vms: [276, 330], wazuh: [190, 430], attack: [190, 610] },
  container: { x: 6, y: 86, w: 378, h: 584 },
  header: [20, 112],
  lanGroup: { x: 16, y: 262, w: 348, h: 220 },
  lanHeader: [28, 284],
  links: [
    { d: 'M 280 68 L 280 155', kind: 'link', nodes: ['wan', 'firewall'], label: { text: 'vmbr0', x: 288, y: 140, anchor: 'start' } },
    { d: 'M 130 215 L 130 262', kind: 'link', nodes: ['firewall', 'lanSegment', ...lanMembers], label: { text: 'vmbr1', x: 122, y: 245, anchor: 'end' } },
    { d: 'M 300 185 H 376 V 610 H 290', kind: 'link', nodes: ['firewall', 'attack'], label: { text: 'vmbr2', x: 370, y: 540, anchor: 'end' } },
    { d: 'M 190 215 L 190 400', kind: 'telemetry', nodes: ['firewall', 'wazuh', 'lanSegment'], label: { text: 'alertes', x: 198, y: 245, anchor: 'start' } },
    { d: 'M 104 360 V 430 H 90', kind: 'telemetry', nodes: ['lan', 'wazuh', 'lanSegment'], label: { text: 'logs', x: 98, y: 395, anchor: 'end' } },
    { d: 'M 276 360 V 430 H 290', kind: 'telemetry', nodes: ['vms', 'wazuh', 'lanSegment'] },
    { d: 'M 190 482 L 190 580', kind: 'drop', nodes: ['lanSegment', 'attack', 'firewall', ...lanMembers] },
  ],
  dropBadge: [190, 531],
}

const ruleStyle: Record<LabNode['rules'][number]['action'], { icon: typeof Ban; cls: string }> = {
  Bloqué: { icon: Ban, cls: 'bg-rose-500/10 text-rose-700 ring-rose-500/25 dark:text-rose-400' },
  Alerte: { icon: Bell, cls: 'bg-amber-500/10 text-amber-700 ring-amber-500/25 dark:text-amber-400' },
  Autorisé: { icon: CheckCircle2, cls: 'bg-emerald-500/10 text-emerald-700 ring-emerald-500/25 dark:text-emerald-400' },
  Flux: { icon: ArrowRightLeft, cls: 'bg-accent/10 text-accent ring-accent/25' },
}

// ---------------------------------------------------------------------------
// Rendu SVG
// ---------------------------------------------------------------------------

function onActivate(e: KeyboardEvent, fn: () => void) {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault()
    fn()
  }
}

/** Conteneur cliquable (Proxmox VE, Segment LAN). */
function GroupBox({
  id,
  box,
  header,
  title,
  subtitle,
  font,
  selected,
  onSelect,
  dashed,
}: {
  id: GroupId
  box: Box
  header: [number, number]
  title: string
  subtitle?: string
  font: number
  selected: boolean
  onSelect: (id: LabNodeId) => void
  dashed: boolean
}) {
  const s = nodeStyle[id]
  return (
    <g
      role="button"
      tabIndex={0}
      aria-pressed={selected}
      aria-label={title}
      onClick={(e) => {
        e.stopPropagation()
        onSelect(id)
      }}
      onKeyDown={(e) => onActivate(e, () => onSelect(id))}
      className="group cursor-pointer outline-none"
    >
      <rect
        x={box.x}
        y={box.y}
        width={box.w}
        height={box.h}
        rx={id === 'proxmox' ? 20 : 16}
        style={{
          fill: selected ? mix(s.color, 8, 'transparent') : id === 'proxmox' ? mix('var(--accent)', 3, 'transparent') : mix(s.color, 5, 'transparent'),
          stroke: selected ? s.color : id === 'proxmox' ? 'var(--line-strong)' : mix(s.color, 55, 'var(--surface)'),
          transition: 'all .2s',
        }}
        strokeWidth={selected ? 2 : 1.3}
        strokeDasharray={selected || !dashed ? undefined : '6 6'}
        className="group-hover:[stroke:var(--muted)] group-focus-visible:[stroke:var(--accent)]"
      />
      <g transform={`translate(${header[0]} ${header[1]})`}>
        <rect x={0} y={-15} width={24} height={24} rx={7} style={{ fill: mix(s.color, 18, 'transparent') }} />
        <foreignObject x={4} y={-11} width={16} height={16}>
          <s.icon width={16} height={16} color={s.color} />
        </foreignObject>
        <text x={33} y={2} fontSize={font} fontWeight={650} style={{ fill: 'var(--ink)' }}>
          {title}
        </text>
        {subtitle && (
          <text x={33} y={18} fontSize={font - 3.5} fontFamily="var(--font-mono)" style={{ fill: 'var(--muted)' }}>
            {subtitle}
          </text>
        )}
      </g>
    </g>
  )
}

function Diagram({ layout, selected, onSelect, className }: { layout: Layout; selected: LabNodeId; onSelect: (id: LabNodeId) => void; className: string }) {
  const { h, pos } = layout
  const proxSel = selected === 'proxmox'
  const blocks = labNodes.filter((n): n is LabNode & { id: BlockId } => n.id !== 'proxmox' && n.id !== 'lanSegment')

  return (
    <svg viewBox={layout.viewBox} className={className} role="group" aria-label="Schéma d'architecture du Home Lab">
      <GroupBox
        id="proxmox"
        box={layout.container}
        header={layout.header}
        title="Hyperviseur Proxmox VE"
        subtitle="serveur dédié · KVM"
        font={layout.font - 0.5}
        selected={proxSel}
        onSelect={onSelect}
        dashed
      />

      {/* Légende des bridges Linux */}
      {layout.legend && (
        <g transform={`translate(${layout.legend[0]} ${layout.legend[1]})`} fontFamily="var(--font-mono)" fontSize={11} pointerEvents="none">
          {[
            ['vmbr0', 'WAN', nodeStyle.wan.color],
            ['vmbr1', 'LAN', nodeStyle.lanSegment.color],
            ['vmbr2', 'ATTACK', nodeStyle.attack.color],
          ].map(([br, name, color], i) => (
            <g key={br} transform={`translate(${-(2 - i) * 112 - 106} -12)`}>
              <rect width={106} height={22} rx={11} style={{ fill: mix(color, 12, 'var(--surface)'), stroke: mix(color, 35, 'var(--surface)') }} />
              <text x={53} y={15} textAnchor="middle" style={{ fill: 'var(--ink)' }}>
                {br} · {name}
              </text>
            </g>
          ))}
        </g>
      )}

      <GroupBox
        id="lanSegment"
        box={layout.lanGroup}
        header={layout.lanHeader}
        title="Segment LAN · vmbr1"
        font={layout.font - 1.5}
        selected={selected === 'lanSegment'}
        onSelect={onSelect}
        dashed={false}
      />

      {/* Connecteurs */}
      {layout.links.map((l) => {
        const on = l.nodes.includes(selected) || (proxSel && l.kind === 'link')
        if (l.kind === 'drop') {
          return (
            <path key={l.d} d={l.d} fill="none" stroke="#F43F5E" strokeOpacity={on ? 0.95 : 0.6} strokeWidth={on ? 2 : 1.6} strokeDasharray="3 5" />
          )
        }
        const tele = l.kind === 'telemetry'
        const color = tele ? nodeStyle.wazuh.color : 'var(--accent)'
        return (
          <g key={l.d} pointerEvents="none">
            <path
              d={l.d}
              fill="none"
              style={{ stroke: on ? color : 'var(--line-strong)', transition: 'stroke .25s' }}
              strokeWidth={on ? 2 : 1.5}
              strokeDasharray={tele ? '2 5' : undefined}
              strokeLinecap="round"
              strokeLinejoin="round"
              className={on ? (tele ? 'flow-dots' : 'flow-line') : undefined}
            />
            {l.label && (
              <text
                x={l.label.x}
                y={l.label.y}
                textAnchor={l.label.anchor ?? 'middle'}
                fontSize={10.5}
                fontFamily="var(--font-mono)"
                style={{ fill: on ? color : 'var(--muted)', transition: 'fill .25s' }}
              >
                {l.label.text}
              </text>
            )}
          </g>
        )
      })}

      {/* Badge Drop IPS (vmbr2 → vmbr1) */}
      <g transform={`translate(${layout.dropBadge[0]} ${layout.dropBadge[1]})`} pointerEvents="none">
        <rect x={-38} y={-20} width={76} height={40} rx={12} style={{ fill: mix('#F43F5E', 14), stroke: mix('#F43F5E', 45) }} />
        <text textAnchor="middle" y={-3} fontSize={11.5} fontWeight={700} fontFamily="var(--font-mono)" className="fill-rose-600 dark:fill-rose-400">
          ✕ Drop
        </text>
        <text textAnchor="middle" y={12} fontSize={10} fontWeight={600} fontFamily="var(--font-mono)" className="fill-rose-600 dark:fill-rose-400">
          IPS
        </text>
      </g>

      {/* Briques */}
      {blocks.map((n) => {
        const [cx, cy] = pos[n.id]
        const w = layout.wide?.[n.id] ?? layout.w
        const s = nodeStyle[n.id]
        const isSel = selected === n.id
        const inLan = selected === 'lanSegment' && lanMembers.includes(n.id)
        const Icon = s.icon
        const iconBox = h - 28
        return (
          <g
            key={n.id}
            transform={`translate(${cx - w / 2} ${cy - h / 2})`}
            role="button"
            tabIndex={0}
            aria-pressed={isSel}
            aria-label={`${n.label} — ${n.sublabel}`}
            onClick={(e) => {
              e.stopPropagation()
              onSelect(n.id)
            }}
            onKeyDown={(e) => onActivate(e, () => onSelect(n.id))}
            className="group cursor-pointer outline-none"
          >
            <rect
              width={w}
              height={h}
              rx={14}
              style={{
                fill: isSel ? mix(s.color, 12) : 'var(--surface)',
                stroke: isSel ? s.color : inLan ? mix(nodeStyle.lanSegment.color, 70, 'var(--surface)') : 'var(--line-strong)',
                filter: isSel ? `drop-shadow(0 6px 16px ${mix(s.color, 35, 'transparent')})` : undefined,
                transition: 'all .2s',
              }}
              strokeWidth={isSel ? 2 : 1.2}
              className="group-hover:[stroke:var(--muted)] group-focus-visible:[stroke:var(--accent)]"
            />
            <rect x={12} y={14} width={iconBox} height={iconBox} rx={10} style={{ fill: mix(s.color, isSel ? 24 : 16, 'transparent') }} />
            <foreignObject x={12 + (iconBox - 20) / 2} y={14 + (iconBox - 20) / 2} width={20} height={20}>
              <Icon width={20} height={20} color={s.color} />
            </foreignObject>
            <text x={iconBox + 22} y={h / 2 - 3} fontSize={layout.font} fontWeight={600} style={{ fill: 'var(--ink)' }}>
              {n.diagramLabel ?? n.label}
            </text>
            <text x={iconBox + 22} y={h / 2 + 15} fontSize={layout.font - 3.5} fontFamily="var(--font-mono)" style={{ fill: 'var(--muted)' }}>
              {n.diagramSublabel ?? n.sublabel}
            </text>
          </g>
        )
      })}
    </svg>
  )
}

// ---------------------------------------------------------------------------
// Composant principal : schéma + fiche détaillée
// ---------------------------------------------------------------------------

export default function NetworkDiagram() {
  const [selected, setSelected] = useState<LabNodeId>('firewall')
  const node = labNodes.find((n) => n.id === selected)!
  const s = nodeStyle[node.id]
  const Icon = s.icon

  return (
    <div className="grid gap-4 xl:grid-cols-[1.65fr_1fr]">
      <div className="card bg-dots relative p-4 sm:p-6">
        <div className="mb-3 flex items-center justify-between gap-3">
          <span className="text-sm font-semibold text-ink">Architecture du Home Lab</span>
          <span className="inline-flex items-center gap-1.5 text-xs text-muted">
            <MousePointerClick className="h-3.5 w-3.5" /> Cliquez sur un bloc
          </span>
        </div>
        <Diagram layout={desktop} selected={selected} onSelect={setSelected} className="hidden w-full sm:block" />
        <Diagram layout={mobile} selected={selected} onSelect={setSelected} className="mx-auto block w-full max-w-sm sm:hidden" />

        {/* Légende des flux */}
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted">
          <span className="inline-flex items-center gap-2">
            <span className="h-0.5 w-5 rounded bg-accent" /> Réseau (bridge)
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="w-5 border-t-2 border-dotted border-amber-500" /> Télémétrie / logs
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="w-5 border-t-2 border-dashed border-rose-500" /> Flux bloqué (IPS)
          </span>
        </div>
      </div>

      <div className="card p-6" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.div
            key={node.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl" style={{ background: mix(s.color, 16, 'transparent'), color: s.color }}>
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-semibold text-ink">{node.label}</h3>
                <p className="font-mono text-xs text-muted">{node.sublabel}</p>
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-muted">
              <RichText text={node.description} />
            </p>

            <p className="mt-5 mb-2 text-xs font-semibold tracking-wide text-ink uppercase">Composants techniques</p>
            <div className="flex flex-wrap gap-1.5">
              {node.components.map((c) => (
                <span key={c} className="tag">
                  {c}
                </span>
              ))}
            </div>

            <p className="mt-5 mb-2 text-xs font-semibold tracking-wide text-ink uppercase">Flux & règles de sécurité</p>
            <ul className="space-y-2">
              {node.rules.map((r) => {
                const rs = ruleStyle[r.action]
                const RIcon = rs.icon
                return (
                  <li key={r.text} className="flex items-start gap-2.5 text-sm text-muted">
                    <span className={`mt-px inline-flex shrink-0 items-center gap-1 rounded-md px-1.5 py-0.5 text-[0.7rem] font-semibold ring-1 ${rs.cls}`}>
                      <RIcon className="h-3 w-3" />
                      {r.action}
                    </span>
                    <span>
                      <RichText text={r.text} />
                    </span>
                  </li>
                )
              })}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
